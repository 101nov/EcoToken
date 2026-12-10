import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserProvider, Contract } from 'ethers';
import config from './contract.json';
import './style.css';

const STATES = ['Pending', 'Approved', 'Rejected'];
const shorten = x => x ? `${x.slice(0, 6)}…${x.slice(-4)}` : '-';

function App() {
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [isVerifier, setIsVerifier] = useState(false);
  const [balance, setBalance] = useState('0');
  const [claims, setClaims] = useState([]);
  const [receipt, setReceipt] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [tab, setTab] = useState('participant');

  async function connect() {
    try {
      if (!window.ethereum) throw new Error('Install MetaMask first.');
      if (!config.address || !config.abi.length) throw new Error('Deploy contract first (npm run deploy:local).');
      const provider = new BrowserProvider(window.ethereum);
      await provider.send('eth_requestAccounts', []);
      const network = await provider.getNetwork();
      if (Number(network.chainId) !== config.chainId) throw new Error(`Wrong network: switch MetaMask to chain ID ${config.chainId}.`);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const instance = new Contract(config.address, config.abi, signer);
      setContract(instance); setAccount(address);
      setIsVerifier(await instance.verifiers(address));
      setNotice('Wallet connected.');
      await load(instance, address);
    } catch (error) { setNotice(error.shortMessage || error.message); }
  }

  async function load(instance = contract, address = account) {
    if (!instance || !address) return;
    try {
      const count = Number(await instance.claimCount());
      const all = await Promise.all(Array.from({ length: count }, (_, i) => instance.getClaim(i + 1)));
      setClaims(all.map((c, i) => ({ id: i + 1, participant: c.participant, receipt: c.receiptReference, status: Number(c.status), decidedBy: c.decidedBy })).reverse());
      setBalance((await instance.balances(address)).toString());
      setIsVerifier(await instance.verifiers(address));
    } catch (error) { setNotice(error.shortMessage || error.message); }
  }

  async function transact(work) {
    if (!contract) return setNotice('Connect wallet first.');
    setBusy(true);
    try {
      const tx = await work();
      setNotice(`Transaction submitted: ${shorten(tx.hash)}. Waiting for confirmation…`);
      await tx.wait();
      setNotice('Transaction confirmed on-chain.');
      await load();
    } catch (error) { setNotice(error.reason || error.shortMessage || error.message); }
    finally { setBusy(false); }
  }

  async function submit(e) {
    e.preventDefault();
    const value = receipt.trim();
    if (!value) return setNotice('Enter a receipt reference.');
    await transact(() => contract.submitClaim(value));
    setReceipt('');
  }

  useEffect(() => {
    if (!window.ethereum) return;
    const reset = () => { setAccount(''); setContract(null); setClaims([]); setBalance('0'); setNotice('Wallet/network changed: reconnect.'); };
    window.ethereum.on?.('accountsChanged', reset);
    window.ethereum.on?.('chainChanged', reset);
    return () => { window.ethereum.removeListener?.('accountsChanged', reset); window.ethereum.removeListener?.('chainChanged', reset); };
  }, []);

  const mine = claims.filter(c => c.participant.toLowerCase() === account.toLowerCase());
  const pending = claims.filter(c => c.status === 0);

  return <div className="shell">
    <header><div><p className="eyebrow">CS 173 · BLOCKCHAIN MVP</p><h1>♻ Eco Token</h1><p>Verified recycling. Transparent rewards.</p></div><button onClick={connect}>{account ? shorten(account) : 'Connect MetaMask'}</button></header>
    <section className="stats"><article><span>My ECO points</span><strong>{balance} ECO</strong></article><article><span>Reward per approval</span><strong>+5 ECO</strong></article><article><span>Mock redemption</span><strong>10 ECO</strong></article></section>
    <nav><button className={tab === 'participant' ? 'active' : ''} onClick={() => setTab('participant')}>Participant</button><button className={tab === 'verifier' ? 'active' : ''} onClick={() => setTab('verifier')}>Verifier {isVerifier ? '✓' : '🔒'}</button><button onClick={() => load()} disabled={!contract || busy}>↻ Refresh</button></nav>
    {tab === 'participant' ? <main className="grid">
      <section className="card"><h2>Submit a recycling claim</h2><p>Enter a synthetic receipt reference. An authorized human verifier decides whether to approve it.</p><form onSubmit={submit}><label htmlFor="receipt">Receipt reference</label><input id="receipt" value={receipt} onChange={e => setReceipt(e.target.value)} placeholder="e.g. REC-001"/><button disabled={busy || !contract}>Submit claim</button></form></section>
      <section className="card"><h2>Redeem mock reward</h2><p>Each redemption costs 10 ECO points. No physical prize is issued.</p><button disabled={busy || !contract || Number(balance) < 10} onClick={() => transact(() => contract.redeemReward())}>Redeem for 10 ECO</button></section>
      <section className="card wide"><h2>My claims</h2>{!mine.length ? <p>No claims yet.</p> : <div className="tableWrap"><table><thead><tr><th>ID</th><th>Receipt</th><th>Status</th></tr></thead><tbody>{mine.map(c => <tr key={c.id}><td>#{c.id}</td><td>{c.receipt}</td><td><span className={`badge state${c.status}`}>{STATES[c.status]}</span></td></tr>)}</tbody></table></div>}</section>
    </main> : <main className="grid"><section className="card wide"><h2>Pending verification</h2><p>{isVerifier ? 'Review the prepared receipt evidence off-chain before deciding.' : 'Your current wallet is not an authorized verifier. Connect verifier wallet #1 or #2.'}</p>{!pending.length ? <p>No pending claims.</p> : <div className="tableWrap"><table><thead><tr><th>ID</th><th>Participant</th><th>Receipt</th><th>Decision</th></tr></thead><tbody>{pending.map(c => <tr key={c.id}><td>#{c.id}</td><td>{shorten(c.participant)}</td><td>{c.receipt}</td><td><div className="actions"><button disabled={!isVerifier || busy} onClick={() => transact(() => contract.approveClaim(c.id))}>Approve</button><button className="danger" disabled={!isVerifier || busy} onClick={() => transact(() => contract.rejectClaim(c.id))}>Reject</button></div></td></tr>)}</tbody></table></div>}</section></main>}
    <footer><span>{notice || 'Connect a wallet to begin.'}</span><small>Network chain ID: {config.chainId} · Demo only · No transferable token</small></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
