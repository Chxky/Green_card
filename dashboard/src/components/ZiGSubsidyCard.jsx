import React from 'react';
import { formatCurrency, formatCardNumber } from '@workspace/wallet';
import { ShieldCheck, Coins } from 'lucide-react';

export default function ZiGSubsidyCard({ wallet }) {
  // Use ZiG (Zimbabwe Gold) as currency
  const formattedBalance = wallet?.balance ? formatCurrency(wallet.balance).replace('$', 'ZiG ') : 'ZiG 0.00';
  const displayCardNumber = wallet?.cardNumber ? formatCardNumber(wallet.cardNumber) : '**** **** **** ****';

  return (
    <div style={{
      background: 'linear-gradient(135deg, #006400 0%, #004b00 100%)', // Deep Green
      borderRadius: '20px',
      padding: '2rem',
      color: 'white',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 10px 30px rgba(0, 100, 0, 0.3)',
      minHeight: '220px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}>
      {/* Abstract background shapes */}
      <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255, 179, 0, 0.15)' }} />
      <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(211, 47, 47, 0.15)' }} />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
        <div>
          <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px' }}>Govt Subsidy Wallet</p>
          <h2 style={{ margin: '0.5rem 0 0 0', fontSize: '2.5rem', fontWeight: 'bold', color: '#FFB300' }}>
            {formattedBalance}
          </h2>
        </div>
        <Coins size={32} color="#FFB300" />
      </div>

      <div style={{ position: 'relative', zIndex: 1, marginTop: '2rem' }}>
        <p style={{ margin: '0 0 1rem 0', fontSize: '1.2rem', letterSpacing: '2px', fontFamily: 'monospace', opacity: 0.9 }}>
          {displayCardNumber}
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ margin: 0, fontSize: '0.7rem', opacity: 0.7, textTransform: 'uppercase' }}>Citizen DIN</p>
            <p style={{ margin: 0, fontSize: '1rem', fontWeight: '600' }}>ZW-{wallet?.userId?.substring(0,6) || '-------'}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '20px' }}>
             <ShieldCheck size={16} />
             <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>VERIFIED</span>
          </div>
        </div>
      </div>
    </div>
  );
}
