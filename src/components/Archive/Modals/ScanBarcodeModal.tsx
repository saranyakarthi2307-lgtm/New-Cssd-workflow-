import React, { useState } from 'react';
import { QrCode, X, Search, CheckCircle2, ShieldAlert } from 'lucide-react';
import { ArchiveRecord } from '../archiveTypes';

interface ScanBarcodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  records: ArchiveRecord[];
  onFoundRecord: (record: ArchiveRecord) => void;
}

export const ScanBarcodeModal: React.FC<ScanBarcodeModalProps> = ({
  isOpen,
  onClose,
  records,
  onFoundRecord
}) => {
  const [scannedCode, setScannedCode] = useState('');
  const [scanType, setScanType] = useState('Archive ID');
  const [searchError, setSearchError] = useState('');

  if (!isOpen) return null;

  const sampleCodes = [
    { type: 'Archive Barcode', code: 'ARC-2026-000184' },
    { type: 'Load Barcode', code: 'ST-2026-0809-004' },
    { type: 'Package Barcode', code: 'PKG-2026-5158' },
    { type: 'Tray Barcode', code: 'TRAY-ER-502' },
    { type: 'BI Barcode', code: 'BI-TEST-2026-0810-0012' },
    { type: 'CI Barcode', code: 'CI-2026-0810-001' },
    { type: 'Dispatch Barcode', code: 'DSP-2026-0810-001' }
  ];

  const handleSimulateScan = (codeToUse?: string) => {
    const code = codeToUse || scannedCode;
    if (!code) return;

    const query = code.trim().toLowerCase();
    const found = records.find(r => 
      r.id.toLowerCase() === query ||
      r.originalId.toLowerCase() === query ||
      r.packageId?.toLowerCase() === query ||
      r.trayId?.toLowerCase() === query ||
      r.biTestId?.toLowerCase() === query ||
      r.ciTestId?.toLowerCase() === query ||
      r.dispatchId?.toLowerCase() === query
    );

    if (found) {
      onFoundRecord(found);
      onClose();
      setScannedCode('');
      setSearchError('');
    } else {
      setSearchError(`No archived record found matching barcode: "${code}"`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-5 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <QrCode className="w-4 h-4 text-emerald-400" />
            SCAN BARCODE / QR SIMULATION
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Disclaimer Notice */}
        <div className="p-2.5 bg-amber-950/40 border border-amber-500/30 rounded-lg text-[11px] text-amber-200 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>SCAN SIMULATION:</strong> Demonstration frontend scanner interface.
          </span>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
              Barcode / QR Target Type
            </label>
            <select
              value={scanType}
              onChange={(e) => setScanType(e.target.value)}
              className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
            >
              <option value="Archive ID">Scan Archive Barcode</option>
              <option value="Package Barcode">Scan Package Barcode</option>
              <option value="Tray Barcode">Scan Tray Barcode</option>
              <option value="Load Barcode">Scan Load Barcode</option>
              <option value="BI Barcode">Scan BI Barcode</option>
              <option value="CI Barcode">Scan CI Barcode</option>
              <option value="Dispatch Barcode">Scan Dispatch Barcode</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">
              Simulated Optical Scanner Input
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={scannedCode}
                onChange={(e) => {
                  setScannedCode(e.target.value);
                  setSearchError('');
                }}
                placeholder="Enter or scan barcode string..."
                className="flex-1 p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white font-mono"
              />
              <button
                onClick={() => handleSimulateScan()}
                className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs"
              >
                Decode
              </button>
            </div>
            {searchError && (
              <p className="text-[11px] text-rose-400 font-medium mt-1">{searchError}</p>
            )}
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase">
              Quick Test Barcodes (Click to Scan)
            </label>
            <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto pr-1">
              {sampleCodes.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSimulateScan(item.code)}
                  className="p-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-left flex items-center justify-between text-xs transition-colors cursor-pointer"
                >
                  <span className="text-slate-400 font-medium">{item.type}</span>
                  <span className="font-mono text-cyan-300 font-bold">{item.code}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-800 pt-3">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg"
          >
            Close Scanner
          </button>
        </div>
      </div>
    </div>
  );
};
