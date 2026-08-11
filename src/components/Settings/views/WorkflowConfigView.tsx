import React from 'react';
import { 
  GitBranch, 
  ShieldCheck, 
  Check, 
  X, 
  AlertTriangle, 
  Lock,
  Save,
  RotateCcw
} from 'lucide-react';
import { WorkflowStageConfig } from '../types';

interface WorkflowConfigViewProps {
  workflowStages: WorkflowStageConfig[];
  onUpdateStage: (stageId: string, updatedFields: Partial<WorkflowStageConfig>) => void;
  onSave: () => void;
  onReset: () => void;
}

export const WorkflowConfigView: React.FC<WorkflowConfigViewProps> = ({
  workflowStages,
  onUpdateStage,
  onSave,
  onReset
}) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-purple-500/10 border border-purple-500/20 rounded-2xl text-purple-400">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                CSSD WORKFLOW CONTROL CENTER
              </h2>
              <p className="text-xs text-slate-400">
                Configure mandatory fields, verifications, approvals, QA holds and audit event generation for all 9 CSSD stages
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <button
              type="button"
              onClick={onSave}
              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Save className="w-3.5 h-3.5 text-slate-950" /> Save Workflow Rules
            </button>
          </div>
        </div>

        {/* Safety Guardrail Notice */}
        <div className="p-3.5 bg-rose-950/20 border border-rose-500/30 rounded-2xl text-xs text-rose-300 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 text-rose-400" />
          <span>
            <strong>Traceability Guardrail:</strong> Critical traceability and audit controls cannot be disabled without Level 5 Administrator authorization.
          </span>
        </div>
      </div>

      {/* Interactive Workflow Stages Configurator Grid */}
      <div className="space-y-4">
        {workflowStages.map((stage, index) => (
          <div
            key={stage.id}
            className={`
              bg-slate-900/90 border rounded-3xl p-5 shadow-lg transition-all space-y-4
              ${stage.isCritical ? 'border-purple-500/30' : 'border-slate-800'}
            `}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-xl bg-slate-800 border border-slate-700 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                    <span>{stage.stageName}</span>
                    {stage.isCritical && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
                        CRITICAL STAGE
                      </span>
                    )}
                  </h3>
                  <p className="text-[11px] text-slate-400">Stage Rules & Control Switches</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  ACTIVE STAGE
                </span>
              </div>
            </div>

            {/* 7 Configurable Toggle Controls per stage */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Mandatory Fields */}
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between cursor-pointer hover:border-slate-700">
                <span className="text-xs font-medium text-slate-300">Mandatory Fields</span>
                <input
                  type="checkbox"
                  checked={stage.mandatoryFields}
                  onChange={(e) => onUpdateStage(stage.id, { mandatoryFields: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                />
              </label>

              {/* Required Verification */}
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between cursor-pointer hover:border-slate-700">
                <span className="text-xs font-medium text-slate-300">Required Verification</span>
                <input
                  type="checkbox"
                  checked={stage.requiredVerification}
                  onChange={(e) => onUpdateStage(stage.id, { requiredVerification: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                />
              </label>

              {/* Approval Requirement */}
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between cursor-pointer hover:border-slate-700">
                <span className="text-xs font-medium text-slate-300">Approval Requirement</span>
                <input
                  type="checkbox"
                  checked={stage.approvalRequirement}
                  onChange={(e) => onUpdateStage(stage.id, { approvalRequirement: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                />
              </label>

              {/* Exception Handling */}
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between cursor-pointer hover:border-slate-700">
                <span className="text-xs font-medium text-slate-300">Exception Handling</span>
                <input
                  type="checkbox"
                  checked={stage.exceptionHandling}
                  onChange={(e) => onUpdateStage(stage.id, { exceptionHandling: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                />
              </label>

              {/* Hold Workflow */}
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between cursor-pointer hover:border-slate-700">
                <span className="text-xs font-medium text-slate-300">Hold Workflow Allowed</span>
                <input
                  type="checkbox"
                  checked={stage.holdWorkflow}
                  onChange={(e) => onUpdateStage(stage.id, { holdWorkflow: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                />
              </label>

              {/* QA Release Requirement */}
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between cursor-pointer hover:border-slate-700">
                <span className="text-xs font-medium text-slate-300">QA Release Req.</span>
                <input
                  type="checkbox"
                  checked={stage.qaReleaseRequirement}
                  onChange={(e) => onUpdateStage(stage.id, { qaReleaseRequirement: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                />
              </label>

              {/* Audit Event Generation */}
              <label className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between cursor-pointer hover:border-slate-700 sm:col-span-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-slate-300">Audit Event Generation</span>
                  <Lock className="w-3 h-3 text-amber-400" />
                </div>
                <input
                  type="checkbox"
                  checked={stage.auditEventGeneration}
                  disabled={stage.isCritical} // Cannot disable for critical stages without admin override
                  onChange={(e) => onUpdateStage(stage.id, { auditEventGeneration: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                />
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
