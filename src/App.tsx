import React, { useState, useEffect } from 'react';
import { FileText, Download, Shield, Lock, ArrowLeft } from 'lucide-react';
import jsPDF from 'jspdf';

export default function App() {
  const [contratante, setContratante] = useState('');
  const [cnpjCpf, setCnpjCpf] = useState('');
  const [contratado, setContratado] = useState('');
  const [objeto, setObjeto] = useState('');
  const [valor, setValor] = useState('');
  const [prazo, setPrazo] = useState('');
  const [email, setEmail] = useState('');
  const [baixado, setBaixado] = useState(false);
  const [erroEmail, setErroEmail] = useState('');

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key)) || (e.ctrlKey && e.key === 'u')) {
        e.preventDefault();
      }
    };
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const gerarPdf = () => {
    if (!email || !email.includes('@')) {
      setErroEmail('Por favor, informe um e-mail válido para liberar o download gratuito.');
      return;
    }
    setErroEmail('');
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('CONTRATO DE PRESTAÇÃO DE SERVIÇOS', 20, 20);
    doc.setFontSize(12);
    doc.text(`CONTRATANTE: ${contratante || '____________________'} (CPF/CNPJ: ${cnpjCpf || '___'})`, 20, 35);
    doc.text(`CONTRATADO: ${contratado || '____________________'}`, 20, 45);
    doc.text('CLÁUSULA PRIMEIRA - DO OBJETO', 20, 60);
    doc.text(objeto || 'O presente contrato tem por objeto a prestação dos serviços acordados.', 20, 70, { maxWidth: 170 });
    doc.text('CLÁUSULA SEGUNDA - DO VALOR E PAGAMENTO', 20, 100);
    doc.text(`Pelos serviços prestados, o CONTRATANTE pagará o valor de R$ ${valor || '0,00'}.`, 20, 110);
    doc.text('CLÁUSULA TERCEIRA - DO PRAZO', 20, 130);
    doc.text(`O prazo de execução é de ${prazo || '30'} dias.`, 20, 140);
    doc.text('E por estarem justos e contratados, assinam o presente.', 20, 170);
    doc.save('contrato-prestacao-de-servicos.pdf');
    setBaixado(true);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 select-none">
      <header className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <FileText className="text-cyan-400 w-8 h-8" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">Gerador de Contratos Pro</h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span>Protegido contra cópia</span>
        </div>
      </header>

      <div className="grid md:grid-cols-2 gap-6 bg-slate-900/60 p-6 rounded-xl border border-slate-800 shadow-xl">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-cyan-300">Dados do Contrato</h2>
          <div>
            <label className="block text-xs uppercase text-slate-400 mb-1">Nome / Razão Social Contratante</label>
            <input type="text" value={contratante} onChange={e => setContratante(e.target.value)} placeholder="Ex: Empresa ABC Ltda" className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-white focus:border-cyan-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs uppercase text-slate-400 mb-1">CPF ou CNPJ</label>
            <input type="text" value={cnpjCpf} onChange={e => setCnpjCpf(e.target.value)} placeholder="00.000.000/0001-00" className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-white focus:border-cyan-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs uppercase text-slate-400 mb-1">Nome do Contratado</label>
            <input type="text" value={contratado} onChange={e => setContratado(e.target.value)} placeholder="Seu Nome ou Empresa" className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-white focus:border-cyan-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs uppercase text-slate-400 mb-1">Objeto do Contrato</label>
            <textarea value={objeto} onChange={e => setObjeto(e.target.value)} placeholder="Descreva o serviço..." className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-white focus:border-cyan-500 outline-none h-20" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase text-slate-400 mb-1">Valor (R$)</label>
              <input type="text" value={valor} onChange={e => setValor(e.target.value)} placeholder="1.500,00" className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-white focus:border-cyan-500 outline-none" />
            </div>
            <div>
              <label className="block text-xs uppercase text-slate-400 mb-1">Prazo (Dias)</label>
              <input type="text" value={prazo} onChange={e => setPrazo(e.target.value)} placeholder="30" className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-white focus:border-cyan-500 outline-none" />
            </div>
          </div>
        </div>

        <div className="space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-semibold text-cyan-300 mb-4">Pré-visualização</h2>
            <div className="bg-white text-slate-900 p-6 rounded-lg text-xs leading-relaxed space-y-3 shadow-inner h-72 overflow-y-auto">
              <p className="font-bold text-center">CONTRATO DE PRESTAÇÃO DE SERVIÇOS</p>
              <p><b>CONTRATANTE:</b> {contratante || '[Contratante]'} (CPF/CNPJ: {cnpjCpf || '[CPF/CNPJ]'})</p>
              <p><b>CONTRATADO:</b> {contratado || '[Contratado]'}</p>
              <p><b>OBJETO:</b> {objeto || '[Objeto do contrato]'}</p>
              <p><b>VALOR:</b> R$ {valor || '0,00'}</p>
              <p><b>PRAZO:</b> {prazo || '30'} dias</p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800">
            <div>
              <label className="block text-xs uppercase text-slate-400 mb-1">Seu E-mail para liberar download gratuito</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-white focus:border-cyan-500 outline-none" />
              {erroEmail && <p className="text-red-400 text-xs mt-1">{erroEmail}</p>}
            </div>
            <button onClick={gerarPdf} className="w-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg transition duration-200 flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              Baixar Contrato em PDF
            </button>
            {baixado && <p className="text-emerald-400 text-center text-xs">Contrato baixado com sucesso!</p>}
          </div>
        </div>
      </div>

      <footer className="text-center text-xs text-slate-500 pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© 2026 Gerador de Contratos. Todos os direitos reservados.</p>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">Instagram do Proprietário</a>
      </footer>
    </div>
  );
}
