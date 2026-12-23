package com.deepvisionai

import android.Manifest
import android.content.pm.PackageManager
import android.media.MediaRecorder
import android.os.Build
import androidx.core.content.ContextCompat
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import java.io.File

class AudioRecorderModule(
  private val reactContext: ReactApplicationContext,
) : ReactContextBaseJavaModule(reactContext) {

  private var mediaRecorder: MediaRecorder? = null
  private var currentFilePath: String? = null
  private var startedAtMs: Long = 0L
  private var recording: Boolean = false

  override fun getName(): String = NAME

  companion object {
    const val NAME = "AudioRecorder"
  }

  @ReactMethod
  fun startRecording(promise: Promise) {
    val permissionState =
      ContextCompat.checkSelfPermission(reactContext, Manifest.permission.RECORD_AUDIO)
    if (permissionState != PackageManager.PERMISSION_GRANTED) {
      promise.reject("PERMISSION_DENIED", "Microphone permission is not granted.")
      return
    }

    if (recording && currentFilePath != null) {
      promise.resolve(currentFilePath)
      return
    }

    releaseRecorder()

    try {
      val outputFile =
        File(reactContext.cacheDir, "deep_vision_voice_${System.currentTimeMillis()}.m4a")

      val recorder =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
          MediaRecorder(reactContext)
        } else {
          @Suppress("DEPRECATION")
          MediaRecorder()
        }

      recorder.setAudioSource(MediaRecorder.AudioSource.MIC)
      recorder.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4)
      recorder.setAudioEncoder(MediaRecorder.AudioEncoder.AAC)
      recorder.setAudioSamplingRate(44100)
      recorder.setAudioEncodingBitRate(128000)
      recorder.setOutputFile(outputFile.absolutePath)
      recorder.prepare()
      recorder.start()

      mediaRecorder = recorder
      currentFilePath = outputFile.absolutePath
      startedAtMs = System.currentTimeMillis()
      recording = true

      promise.resolve(outputFile.absolutePath)
    } catch (error: Exception) {
      releaseRecorder()
      promise.reject("RECORDING_START_FAILED", error.message ?: "Failed to start recording.", error)
    }
  }

  @ReactMethod
  fun stopRecording(promise: Promise) {
    if (!recording || mediaRecorder == null) {
      val result = Arguments.createMap()
      result.putNull("filePath")
      result.putDouble("durationMs", 0.0)
      promise.resolve(result)
      return
    }

    val filePath = currentFilePath
    val durationMs = (System.currentTimeMillis() - startedAtMs).coerceAtLeast(0L)

    try {
      mediaRecorder?.stop()
    } catch (_: RuntimeException) {
      // MediaRecorder.stop() can throw if stopped immediately after start(); clean up safely.
    } finally {
      releaseRecorder()
    }

    val result = Arguments.createMap()
    if (filePath != null) {
      result.putString("filePath", filePath)
    } else {
      result.putNull("filePath")
    }
    result.putDouble("durationMs", durationMs.toDouble())
    promise.resolve(result)
  }

  @ReactMethod
  fun isRecording(promise: Promise) {
    promise.resolve(recording)
  }

  @ReactMethod
  fun getAmplitude(promise: Promise) {
    if (!recording || mediaRecorder == null) {
      promise.resolve(0.0)
      return
    }
    try {
      val maxAmp = mediaRecorder?.maxAmplitude ?: 0
      val normalized = (maxAmp.toDouble() / 32767.0).coerceIn(0.0, 1.0)
      promise.resolve(normalized)
    } catch (_: Exception) {
      promise.resolve(0.0)
    }
  }

  override fun invalidate() {
    super.invalidate()
    releaseRecorder()
  }

  private fun releaseRecorder() {
    try {
      mediaRecorder?.reset()
    } catch (_: Exception) {
    }
    try {
      mediaRecorder?.release()
    } catch (_: Exception) {
    }
    mediaRecorder = null
    currentFilePath = null
    startedAtMs = 0L
    recording = false
  }
}
