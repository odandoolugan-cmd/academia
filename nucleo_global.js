// 🧬 NÚCLEO GLOBAL ADAPTATIVO: SETUN 1958 + BITNET (Variables por página)
(function() {
    console.log("🧬 Núcleo Global cargado. Setun + BitNet listos.");

    // 1. LÓGICA TERNARIA (SETUN 1958) - Sin cambios
    window.SetunCore = {
        ternario: function(valor, bajo, alto) {
            if (valor <= bajo) return -1;
            if (valor >= alto) return 1;
            return 0;
        },
        filtroAnalogico: function(signals) {
            if (!signals || signals.length === 0) return 0;
            const avg = signals.reduce((a, b) => a + b, 0) / signals.length;
            if (avg > 0.33) return 1;
            if (avg < -0.33) return -1;
            return 0;
        },
        inferencia: function(datos) {
            let capa1 = [];
            Object.values(datos).forEach(v => {
                if (typeof v === 'number') capa1.push(this.ternario(v, 30, 70));
            });
            if (capa1.length === 0) return { valor: 0, decision: "SIN DATOS", color: "#64748b", senales: [] };
            
            const resultado = this.filtroAnalogico(capa1);
            let decision = "MANTENER (0)", color = "#f59e0b";
            if (resultado === 1) { decision = "POSITIVO (1)"; color = "#10b981"; }
            else if (resultado === -1) { decision = "NEGATIVO (-1)"; color = "#ef4444"; }
            
            return { valor: resultado, decision, color, senales: capa1 };
        }
    };

    // 2. RED NEURONAL (BITNET) - Sin cambios
    window.BitNetCore = {
        evaluar: function(datos) {
            let input = [];
            Object.values(datos).forEach(v => {
                if (typeof v === 'number') {
                    input.push(v > 80 ? 1 : (v < 50 ? -1 : 0));
                }
            });
            if (input.length === 0) return { clase: "SIN DATOS", color: "#64748b", nivel: 0, suma: 0, input: [] };
            
            const suma = input.reduce((a, b) => a + b, 0);
            let clase = "NEUTRO", color = "#f59e0b", nivel = 3;
            if (suma >= 3) { clase = "ÉLITE"; color = "#10b981"; nivel = 5; }
            else if (suma >= 1) { clase = "DESTACADO"; color = "#3b82f6"; nivel = 4; }
            else if (suma <= -3) { clase = "DESCARTE"; color = "#ef4444"; nivel = 1; }
            else if (suma <= -1) { clase = "RIESGO"; color = "#f97316"; nivel = 2; }
            
            return { clase, color, nivel, suma, input };
        }
    };

    // 3. DETECCIÓN DE VARIABLES POR PÁGINA
    function obtenerDatosPagina() {
        const path = window.location.pathname.toLowerCase();
        const title = document.title.toLowerCase();
        
        // Variables por defecto (si no coincide ninguna)
        let datos = { v1: 70, v2: 65, v3: 80, v4: 60 };
        let fuente = "Datos simulados";

        // NEWTRAL (Análisis de noticias)
        if (path.includes('newtral')) {
            datos = { 
                precision: 85, 
                sesgo: 30, 
                verificacion: 90, 
                fuentes: 75 
            };
            fuente = "Análisis de noticias (Newtral)";
        }
        // SOCIEDAD- (Filosofía / Sociedad)
        else if (path.includes('sociedad')) {
            datos = { 
                cohesion: 75, 
                diversidad: 85, 
                conflictos: 40, 
                participacion: 65 
            };
            fuente = "Análisis social (Sociedad-)";
        }
        // NEXTMOON-AI (Inteligencia Artificial)
        else if (path.includes('nextmoon')) {
            datos = { 
                innovacion: 90, 
                precision: 85, 
                velocidad: 75, 
                adopcion: 60 
            };
            fuente = "Análisis de IA (Nextmoon-AI)";
        }
        // LIDERAZGO
        else if (path.includes('liderazgo')) {
            datos = { 
                carisma: 80, 
                vision: 85, 
                empatia: 70, 
                decision: 75 
            };
            fuente = "Análisis de liderazgo";
        }
        // ACADEMIA
        else if (path.includes('academia')) {
            datos = { 
                rigor: 90, 
                originalidad: 75, 
                claridad: 80, 
                impacto: 70 
            };
            fuente = "Análisis académico";
        }
        // HUMANIZE-DEEP
        else if (path.includes('humanize')) {
            datos = { 
                humanidad: 85, 
                fluidez: 80, 
                coherencia: 75, 
                creatividad: 70 
            };
            fuente = "Análisis de humanización";
        }
        // RADIO-
        else if (path.includes('radio')) {
            datos = { 
                calidad: 80, 
                claridad: 85, 
                ritmo: 75, 
                engagement: 70 
            };
            fuente = "Análisis de audio (Radio-)";
        }
        // PRO-SCOUT
        else if (path.includes('pro-scout') || path.includes('scout')) {
            datos = { 
                overall: 82, 
                goles: 17, 
                asistencias: 15, 
                ritmo: 82 
            };
            fuente = "Análisis de jugador (Pro-Scout)";
        }
        // ROOT (Página principal)
        else {
            datos = { 
                v1: 75, 
                v2: 70, 
                v3: 85, 
                v4: 65 
            };
            fuente = "Página principal";
        }
        
        return { datos, fuente };
    }

    // 4. INYECCIÓN AUTOMÁTICA EN LA PÁGINA
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(function() {
            const container = document.querySelector('main') || document.querySelector('.container') || document.body;
            if (!container) return;

            const { datos, fuente } = obtenerDatosPagina();
            const setun = window.SetunCore.inferencia(datos);
            const bitnet = window.BitNetCore.evaluar(datos);

            const panel = document.createElement('div');
            panel.id = 'nucleo-global-panel';
            panel.style.cssText = `
                margin-top: 20px; padding: 15px; border-radius: 10px;
                background: rgba(15, 23, 42, 0.9); border: 2px solid #8b5cf6;
                font-family: 'Courier New', monospace; color: #ecfdf5;
                box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
            `;

            panel.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <span style="font-size:0.8rem; color:#94a3b8; text-transform:uppercase;">🧬 NÚCLEO SETUN 1958 + BITNET</span>
                    <span style="font-size:0.6rem; color:#8b5cf6;">■ ONLINE</span>
                </div>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
                    <div style="background:rgba(0,0,0,0.3); padding:8px; border-radius:6px;">
                        <div style="font-size:0.6rem; color:#94a3b8;">SETUN (TERNARIO)</div>
                        <div style="font-size:1rem; font-weight:bold; color:${setun.color};">${setun.decision}</div>
                        <div style="font-size:0.55rem; color:#64748b;">Señales: [${setun.senales.join(' | ')}]</div>
                    </div>
                    <div style="background:rgba(0,0,0,0.3); padding:8px; border-radius:6px;">
                        <div style="font-size:0.6rem; color:#94a3b8;">BITNET (RED NEURONAL)</div>
                        <div style="font-size:1rem; font-weight:bold; color:${bitnet.color};">${bitnet.clase} (Nivel ${bitnet.nivel})</div>
                        <div style="font-size:0.55rem; color:#64748b;">Vector: [${bitnet.input.join(' | ')}]</div>
                    </div>
                </div>
                <div style="margin-top:10px; font-size:0.55rem; color:#64748b; border-top:1px solid #334155; padding-top:6px;">
                    📍 ${fuente} | ${window.location.pathname}
                </div>
            `;

            const h1 = container.querySelector('h1');
            if (h1) {
                h1.parentNode.insertBefore(panel, h1.nextSibling);
            } else {
                container.prepend(panel);
            }
            console.log("🧬 Panel del Núcleo Global inyectado con datos de " + fuente);
        }, 1500);
    });
})();
