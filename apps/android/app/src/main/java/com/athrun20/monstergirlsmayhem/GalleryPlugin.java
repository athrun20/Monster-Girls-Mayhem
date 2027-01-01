package com.athrun20.monstergirlsmayhem;

import android.Manifest;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.util.regex.Pattern;

/**
 * Saves a picture the game made (SAVE WALLPAPER in the bond picture viewer) in the phone's
 * Pictures folder, under "Monster Girls Mayhem", where the gallery app shows it as an album.
 *
 * The game calls it as Capacitor.nativePromise('MgmGallery', 'save', { name, data }), with a
 * plain file name ending in .jpg and the JPEG as base64. Android 10 and later need no permission
 * (MediaStore); Android 8 and 9 ask once for permission to write to storage.
 */
@CapacitorPlugin(
    name = "MgmGallery",
    permissions = { @Permission(alias = "storage", strings = { Manifest.permission.WRITE_EXTERNAL_STORAGE }) }
)
public class GalleryPlugin extends Plugin {

    private static final String ALBUM = "Monster Girls Mayhem";
    private static final Pattern NAME = Pattern.compile("^[A-Za-z0-9][A-Za-z0-9_-]{0,120}\\.jpg$");
    private static final int MAX_BYTES = 20 * 1024 * 1024;

    @PluginMethod
    public void save(PluginCall call) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q && getPermissionState("storage") != PermissionState.GRANTED) {
            requestPermissionForAlias("storage", call, "storageAnswered");
            return;
        }
        write(call);
    }

    @PermissionCallback
    private void storageAnswered(PluginCall call) {
        if (getPermissionState("storage") == PermissionState.GRANTED) {
            write(call);
        } else {
            call.reject("Permission to save pictures was not given", "DENIED");
        }
    }

    private void write(PluginCall call) {
        String name = call.getString("name", "");
        String data = call.getString("data", "");
        if (name == null || !NAME.matcher(name).matches()) {
            call.reject("Bad file name", "BAD_NAME");
            return;
        }
        byte[] bytes;
        try {
            bytes = Base64.decode(data == null ? "" : data, Base64.DEFAULT);
        } catch (IllegalArgumentException e) {
            call.reject("Bad picture data", "BAD_DATA");
            return;
        }
        if (bytes.length < 4 || bytes.length > MAX_BYTES || (bytes[0] & 0xff) != 0xff || (bytes[1] & 0xff) != 0xd8) {
            call.reject("Not a JPEG picture", "BAD_DATA");
            return;
        }
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                saveWithMediaStore(name, bytes);
            } else {
                saveToFolder(name, bytes);
            }
            JSObject ret = new JSObject();
            ret.put("album", ALBUM);
            call.resolve(ret);
        } catch (IOException | RuntimeException e) {
            call.reject("Could not save the picture", "SAVE_FAILED", e);
        }
    }

    // Android 10+: a new entry in the shared Pictures collection. A name that is taken gets a
    // number from Android, so nothing is overwritten.
    private void saveWithMediaStore(String name, byte[] bytes) throws IOException {
        ContentResolver resolver = getContext().getContentResolver();
        ContentValues values = new ContentValues();
        values.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
        values.put(MediaStore.MediaColumns.MIME_TYPE, "image/jpeg");
        values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + File.separator + ALBUM);
        values.put(MediaStore.MediaColumns.IS_PENDING, 1);
        Uri uri = resolver.insert(MediaStore.Images.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY), values);
        if (uri == null) throw new IOException("MediaStore gave no place for the picture");
        try (OutputStream out = resolver.openOutputStream(uri)) {
            if (out == null) throw new IOException("Could not open the picture for writing");
            out.write(bytes);
        } catch (IOException | RuntimeException e) {
            resolver.delete(uri, null, null);
            throw e;
        }
        values.clear();
        values.put(MediaStore.MediaColumns.IS_PENDING, 0);
        resolver.update(uri, values, null, null);
    }

    // Android 8 and 9: a file in Pictures/Monster Girls Mayhem, then the media scanner is told
    // about it so the gallery shows it.
    @SuppressWarnings("deprecation")
    private void saveToFolder(String name, byte[] bytes) throws IOException {
        File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES), ALBUM);
        if (!dir.isDirectory() && !dir.mkdirs()) throw new IOException("Could not make the picture folder");
        String stem = name.substring(0, name.length() - 4);
        File file = new File(dir, name);
        for (int n = 2; file.exists(); n++) {
            if (n > 999) throw new IOException("Too many copies of this picture");
            file = new File(dir, stem + " (" + n + ").jpg");
        }
        try (FileOutputStream out = new FileOutputStream(file)) {
            out.write(bytes);
        }
        MediaScannerConnection.scanFile(getContext(), new String[] { file.getAbsolutePath() }, new String[] { "image/jpeg" }, null);
    }
}
