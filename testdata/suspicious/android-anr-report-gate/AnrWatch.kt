package com.example.game

import android.os.Debug

object AnrWatch {
  fun reportIfHung(uiRan: Boolean, report: () -> Unit) {
    if (!uiRan && !Debug.isDebuggerConnected() && !Debug.waitingForDebugger()) {
      report()
    }
  }
}
