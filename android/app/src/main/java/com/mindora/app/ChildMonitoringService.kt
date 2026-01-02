package com.mindora.app

import android.accessibilityservice.AccessibilityService
import android.view.accessibility.AccessibilityEvent
import android.util.Log

class ChildMonitoringService : AccessibilityService() {

    override fun onServiceConnected() {
        super.onServiceConnected()
        Log.d("MindoraMonitor", "Service Connected")
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        event?.packageName?.let {
            Log.d("MindoraMonitor", "User opened app: $it")
        }
    }

    override fun onInterrupt() {
        Log.d("MindoraMonitor", "Service Interrupted")
    }
}
