import 'package:flutter/material.dart';

class QRScreen extends StatelessWidget {
  final String credentialTitle;

  const QRScreen({super.key, required this.credentialTitle});

  @override
  Widget build(BuildContext context) {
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
                'Present this code to an authorised verifier.',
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
                child: const Center(
                  child: Icon(Icons.qr_code_2, size: 200, color: Color(0xFF006400)),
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
                child: const Text(
                  'A1B2C3',
                  style: TextStyle(fontSize: 32, letterSpacing: 8, fontWeight: FontWeight.bold, color: Color(0xFFFFB300)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
