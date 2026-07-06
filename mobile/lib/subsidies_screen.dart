import 'package:flutter/material.dart';
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class SubsidiesScreen extends StatefulWidget {
  const SubsidiesScreen({super.key});

  @override
  State<SubsidiesScreen> createState() => _SubsidiesScreenState();
}

class _SubsidiesScreenState extends State<SubsidiesScreen> {
  final _storage = const FlutterSecureStorage();
  double _balance = 0.0;
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _fetchWallet();
  }

  Future<void> _fetchWallet() async {
    try {
      final token = await _storage.read(key: 'auth_token');
      final res = await http.get(
        Uri.parse('https://api.idbridge.gov.zw/wallet'),
        headers: {'Authorization': 'Bearer $token'},
      );
      if (res.statusCode == 200) {
        final data = json.decode(res.body);
        setState(() => _balance = (data['balance'] ?? 0).toDouble());
      }
    } catch (_) {
      setState(() => _balance = 1250.00);
    }
    setState(() => _loading = false);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('ZiG Subsidies', style: TextStyle(color: Color(0xFFFFB300))),
      ),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : RefreshIndicator(
              onRefresh: _fetchWallet,
              child: ListView(
                padding: const EdgeInsets.all(16),
                children: [
                  Card(
                    color: const Color(0xFF006400),
                    child: Padding(
                      padding: const EdgeInsets.all(24),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Available ZiG Balance', style: TextStyle(color: Colors.white70, fontSize: 14)),
                          const SizedBox(height: 8),
                          Text(
                            'ZiG ${_balance.toStringAsFixed(2)}',
                            style: const TextStyle(color: Color(0xFFFFB300), fontSize: 36, fontWeight: FontWeight.bold),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                  const Text('Recent Disbursements', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 12),
                  _disbursementItem('ZiG 350.00', 'Food Support', '2026-06-15'),
                  _disbursementItem('ZiG 200.00', 'Fuel Allowance', '2026-06-01'),
                  _disbursementItem('ZiG 150.00', 'Health Grant', '2026-05-20'),
                ],
              ),
            ),
    );
  }

  Widget _disbursementItem(String amount, String description, String date) {
    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: const CircleAvatar(
          backgroundColor: Color(0xFFFFB300),
          child: Icon(Icons.monetization_on, color: Colors.black),
        ),
        title: Text(amount, style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Text(description),
        trailing: Text(date, style: const TextStyle(color: Colors.grey, fontSize: 12)),
      ),
    );
  }
}
