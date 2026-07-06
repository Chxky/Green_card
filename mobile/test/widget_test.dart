import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mobile/main.dart';

void main() {
  testWidgets('App loads with Vault screen', (WidgetTester tester) async {
    await tester.pumpWidget(const IdBridgeApp());

    expect(find.text('My Credential Vault'), findsOneWidget);
    expect(find.text('ZiG Subsidies'), findsNothing);
    expect(find.text('Notifications'), findsNothing);
    expect(find.text('Settings'), findsNothing);
  });

  testWidgets('Navigation switches between tabs', (WidgetTester tester) async {
    await tester.pumpWidget(const IdBridgeApp());

    await tester.tap(find.byIcon(Icons.monetization_on));
    await tester.pumpAndSettle();
    expect(find.text('ZiG Subsidies'), findsOneWidget);

    await tester.tap(find.byIcon(Icons.notifications));
    await tester.pumpAndSettle();
    expect(find.text('Notifications'), findsOneWidget);

    await tester.tap(find.byIcon(Icons.settings));
    await tester.pumpAndSettle();
    expect(find.text('Settings'), findsOneWidget);

    await tester.tap(find.byIcon(Icons.account_balance_wallet));
    await tester.pumpAndSettle();
    expect(find.text('My Credential Vault'), findsOneWidget);
  });
}
