import 'package:flutter/material.dart';
import 'dart:convert';
import 'package:qr_flutter/qr_flutter.dart';

class QRScreen extends StatelessWidget {
  final String credentialTitle;

  const QRScreen({super.key, required this.credentialTitle});

  @override
  Widget build(BuildContext context) {
    final verificationToken = DateTime.now().millisecondsSinceEpoch.toString();
    final qrData = json.encode({
      "v": verificationToken,
      "t": credentialTitle,
      "ts": DateTime.now().toIso8601String(),
    });

    return Scaffold(
      appBar: AppBar(
        title: const Text('Share Credential'),
      ),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                'Verify $credentialTitle',
                style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 8),
              const Text(
                'Republic of Zimbabwe — Authorised Verification',
                style: TextStyle(color: Colors.grey, fontSize: 12),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 16),
              const Text(
                'Present this QR code to an authorised verifier.',
                style: TextStyle(color: Colors.grey),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 40),
              Container(
                width: 250,
                height: 250,
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: const Color(0xFFFFB300), width: 2),
                ),
                child: Center(
                  child: QrImageView(
                    data: qrData,
                    version: QrVersions.auto,
                    size: 220,
                    backgroundColor: Colors.white,
                    eyeStyle: const QrEyeStyle(
                      eyeShape: QrEyeShape.square,
                      color: Color(0xFF006400),
                    ),
                    dataModuleStyle: const QrDataModuleStyle(
                      dataModuleShape: QrDataModuleShape.square,
                      color: Color(0xFF006400),
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 40),
              const Text(
                'Short Code (USSD/SMS)',
                style: TextStyle(color: Colors.grey, fontSize: 14),
              ),
              const SizedBox(height: 8),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                decoration: BoxDecoration(
                  color: const Color(0xFF1e293b),
                  borderRadius: BorderRadius.circular(8),
                  border: Border.all(color: const Color(0xFFFFB300), width: 1),
                ),
                child: Text(
                  verificationToken.substring(verificationToken.length - 6).toUpperCase(),
                  style: const TextStyle(fontSize: 32, letterSpacing: 8, fontWeight: FontWeight.bold, color: Color(0xFFFFB300)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
