package com.syrian020.tokwik;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context ctx, Intent intent) {
        if (Intent.ACTION_BOOT_COMPLETED.equals(intent.getAction())) {
            try {
                AlarmScheduler.rescheduleAll(ctx);
            } catch (Exception ignored) {}
        }
    }
}
