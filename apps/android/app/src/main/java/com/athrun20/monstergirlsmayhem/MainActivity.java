package com.athrun20.monstergirlsmayhem;

import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    // Android's Back button acts like Esc in the game: it pauses a fight, or goes back one menu,
    // the same way a controller's B button does. When the game has nothing to go back to
    // (the title screen), Back puts the app in the background, as other Android apps do.
    private static final String BACK_AS_ESCAPE_JS =
        "(function () {" +
        "  var t = document.activeElement && document.activeElement !== document.body ? document.activeElement : document.body;" +
        "  var ev = new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true });" +
        "  t.dispatchEvent(ev);" +
        "  return ev.defaultPrevented;" +
        "})()";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // SAVE WALLPAPER: puts the game's bond wallpapers in Pictures (see GalleryPlugin).
        registerPlugin(GalleryPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView webView = getBridge() != null ? getBridge().getWebView() : null;
                if (webView == null) {
                    moveTaskToBack(true);
                    return;
                }
                webView.evaluateJavascript(BACK_AS_ESCAPE_JS, (handled) -> {
                    if (!"true".equals(handled)) moveTaskToBack(true);
                });
            }
        });
    }
}
