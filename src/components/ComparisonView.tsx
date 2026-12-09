import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';

export const ComparisonView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Executive Key Shifts Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Etapas Operacionais',
            value: '13 → Contínuo',
            detail: 'Fim do transporte entre Excel, JSON e utilitários locais',
          },
          {
            label: 'Intervenção do TI',
            value: '1x Final → Zero',
            detail: 'Dispensa execução manual de imp_formando.php via código',
          },
          {
            label: 'Atualização da Fila',
            value: '15 segundos',
            detail: 'Aba Formandos monitora entradas e trocas em tempo real',
          },
          {
            label: 'Saída para Produção',
            value: '2 fichas / A4',
            detail: 'Emissão em massa e exportação organizada por contrato',
          },
        ].map((metric) => (
          <div
            key={metric.label}
            className="bg-white border border-[#dfd8e7] rounded-xl px-5 py-4"
          >
            <div className="text-xs font-semibold text-[#5f5872]">{metric.label}</div>
            <div className="text-xl font-extrabold font-mono tabular-nums text-[#1d192b] mt-1">
              {metric.value}
            </div>
            <p className="text-xs text-[#5f5872] mt-1.5 leading-relaxed">{metric.detail}</p>
          </div>
        ))}
      </div>

      {/* Side-by-Side Windows XP Style Animated Data Transfer Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Old Transfer */}
        <div className="bg-white border border-[#dfd8e7] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="text-base font-extrabold text-[#1d192b]">
                Transferência de Dados — Modelo Anterior
              </h2>
              <span className="text-xs font-mono font-semibold text-[#9a5708]">Lote Único</span>
            </div>
            <p className="text-xs text-[#5f5872] leading-relaxed">
              Dados e fotos passam por múltiplos desvios manuais, manipulações diretas no banco e
              espera do fechamento do lote pelo TI.
            </p>

            <div className="my-4 bg-[#f7f5fa] border border-[#e3dce9] rounded-xl p-3">
              <svg viewBox="0 0 460 112" className="w-full h-auto" aria-label="Fluxo antigo fragmentado">
                <rect x="8" y="46" width="58" height="36" rx="7" fill="#673ab7" />
                <text x="37" y="68" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">
                  Forms
                </text>

                <rect x="103" y="46" width="58" height="36" rx="7" fill="#1d7044" />
                <text x="132" y="68" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">
                  Excel
                </text>

                <rect x="198" y="46" width="58" height="36" rx="7" fill="#1967b2" />
                <text x="227" y="68" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">
                  BD Dir.
                </text>

                <rect x="293" y="46" width="58" height="36" rx="7" fill="#b4690e" />
                <text x="322" y="68" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">
                  Fotos
                </text>

                <rect x="388" y="46" width="64" height="36" rx="7" fill="#1d192b" />
                <text x="420" y="68" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">
                  TI (1x)
                </text>

                <path d="M37 46 Q71 8 132 46" fill="none" stroke="#c8bdd4" strokeWidth="2" strokeDasharray="4 3" />
                <path d="M132 46 Q166 8 227 46" fill="none" stroke="#c8bdd4" strokeWidth="2" strokeDasharray="4 3" />
                <path d="M227 46 Q261 8 322 46" fill="none" stroke="#c8bdd4" strokeWidth="2" strokeDasharray="4 3" />
                <path d="M322 46 Q356 8 420 46" fill="none" stroke="#c8bdd4" strokeWidth="2" strokeDasharray="4 3" />

                <g>
                  <rect x="-7" y="-9" width="14" height="18" rx="2.5" fill="#fff" stroke="#c52828" strokeWidth="2" />
                  <line x1="-3.5" y1="-3" x2="3.5" y2="-3" stroke="#c52828" strokeWidth="1.6" />
                  <line x1="-3.5" y1="2" x2="3.5" y2="2" stroke="#c52828" strokeWidth="1.6" />
                  <animateMotion
                    dur="4.4s"
                    repeatCount="indefinite"
                    path="M 37 46 Q 71 8 132 46 Q 166 8 227 46 Q 261 8 322 46 Q 356 8 420 46"
                  />
                </g>
              </svg>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-[#9a5708]">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Retenção em lote + risco operacional em manipulações diretas no banco</span>
          </div>
        </div>

        {/* New Transfer */}
        <div
          className="border border-[#e4bed1] rounded-2xl p-6 flex flex-col justify-between"
          style={{ background: 'linear-gradient(180deg, #ffffff 0%, #fdf6fa 100%)' }}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="text-base font-extrabold text-[#1d192b]">
                Transferência de Dados — Novo Portal Integrado
              </h2>
              <span className="text-xs font-mono font-semibold text-[#147a49]">Contínuo</span>
            </div>
            <p className="text-xs text-[#5f5872] leading-relaxed">
              Envio validado na entrada grava direto no <code>stillos3</code> e entra na fila de
              conferência humana para emissão automática em A4.
            </p>

            <div className="my-4 bg-white border border-[#ebd2df] rounded-xl p-3">
              <svg viewBox="0 0 460 112" className="w-full h-auto" aria-label="Novo fluxo integrado direto">
                <rect x="14" y="46" width="78" height="36" rx="7" fill="#b80d57" />
                <text x="53" y="68" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">
                  Portal
                </text>

                <rect x="190" y="46" width="84" height="36" rx="7" fill="#1d192b" />
                <text x="232" y="68" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">
                  stillos3
                </text>

                <rect x="366" y="46" width="80" height="36" rx="7" fill="#147a49" />
                <text x="406" y="68" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">
                  Folha A4
                </text>

                <path d="M53 46 Q142 6 232 46" fill="none" stroke="#e5b8ce" strokeWidth="2.5" strokeDasharray="5 4" />
                <path d="M232 46 Q319 6 406 46" fill="none" stroke="#b6e2ca" strokeWidth="2.5" strokeDasharray="5 4" />

                <g>
                  <rect x="-8" y="-9" width="16" height="18" rx="3" fill="#fff" stroke="#b80d57" strokeWidth="2" />
                  <circle cx="0" cy="-2" r="2.2" fill="#147a49" />
                  <animateMotion
                    dur="2.1s"
                    repeatCount="indefinite"
                    path="M 53 46 Q 142 6 232 46 Q 319 6 406 46"
                  />
                </g>
                <g>
                  <rect x="-8" y="-9" width="16" height="18" rx="3" fill="#fff" stroke="#147a49" strokeWidth="2" />
                  <animateMotion
                    dur="2.1s"
                    begin="1.05s"
                    repeatCount="indefinite"
                    path="M 53 46 Q 142 6 232 46 Q 319 6 406 46"
                  />
                </g>
              </svg>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-[#147a49]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Gravação contínua e autônoma, sem script de TI e sem retrabalho manual</span>
          </div>
        </div>
      </div>

      {/* Executive Matrix: Pros, Limitations, Risks (Clean hairline dividers, zero thick left borders) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        <div className="bg-white border border-[#dfd8e7] rounded-2xl p-6">
          <div className="pb-4 mb-5 border-b border-[#ece7f2] flex items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-[#1d192b]">
              Processo Anterior (Google Forms & Local)
            </h3>
            <span className="text-xs text-[#5f5872]">Modelo legado</span>
          </div>

          <div className="divide-y divide-[#ece7f2]">
            <div className="pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#147a49] mb-1">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Vantagem · Flexibilidade no Excel</span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5f5872] leading-relaxed pl-6">
                Permitir ajustar e separar manualmente a base de relatórios da base para fichas
                antes de iniciar a carga.
              </p>
            </div>

            <div className="py-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#9a5708] mb-1">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Limitação · Manipulações diretas no banco e etapas manuais</span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5f5872] leading-relaxed pl-6">
                Exigia coordenar planilhas, tabela temporária, extrações via{' '}
                <code>VIEW/SELECT</code>, <code>TAB_FICHAS_IDENTIFICACAO</code>, conversão para
                JSON, download local e tratamento de imagens no FastStone.
              </p>
            </div>

            <div className="pt-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#c52828] mb-1">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Risco · Execução única via código pelo TI</span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5f5872] leading-relaxed pl-6">
                Como reexecutar <code>imp_formando.php</code> duplicava ou triplicava formandos, a
                carga final só podia rodar 1 única vez ao término do lote pelo TI.
              </p>
            </div>
          </div>
        </div>

        <div
          className="border border-[#e4bed1] rounded-2xl p-6"
          style={{ background: 'linear-gradient(180deg, #ffffff 0%, #fdf7fa 100%)' }}
        >
          <div className="pb-4 mb-5 border-b border-[#ecdbe4] flex items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-[#1d192b]">
              Portal Integrado ao Gerencial Fotos
            </h3>
            <span className="text-xs font-semibold text-[#b80d57]">Modelo atual</span>
          </div>

          <div className="divide-y divide-[#ecdbe4]">
            <div className="pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#147a49] mb-1">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Vantagem · Cadastro e foto na mesma ficha</span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5f5872] leading-relaxed pl-6">
                Gravação direta no <code>stillos3</code> com sequência oficial do Gerencial, fila
                por contrato (15s) e reenvio de foto associado exatamente ao cadastro original.
              </p>
            </div>

            <div className="py-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#147a49] mb-1">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Vantagem · Eliminação de arquivos e autonomia operacional</span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5f5872] leading-relaxed pl-6">
                Emissão em massa (2 fichas por folha A4), identidade dinâmica (Stillos / Mackenzie
                no final F) e exportação por contrato dispensam Excel, JSON, ferramentas locais e
                intervenção do TI.
              </p>
            </div>

            <div className="pt-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#9a5708] mb-1">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Limitação · Dependências operacionais</span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5f5872] leading-relaxed pl-6">
                Depende da disponibilidade de portal, banco, pasta privada e e-mail. A revisão da
                foto continua exigindo equipe humana, e o prazo de 1h para reenvio exige novo
                acesso caso expire.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
