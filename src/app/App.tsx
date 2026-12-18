import { useMemo, useState } from 'react';
import { Activity, Cable, FileText, FolderOpen, Network, Save, Settings, ShieldCheck, Trash2 } from 'lucide-react';
import { createElement, createEmptyProject, type EditorTool, type NetworkElement, type NetworkElementType, type SupportType, SUPPORT_TYPE_LABELS } from '../domain/model/network';
import { SchematicEditor } from '../modules/schematic/SchematicEditor';

const tabs = ['Схема', 'Расчёты', 'Таблицы', 'Отчёт', 'Настройки'];
const tools: { id: EditorTool; label: string }[] = [
 { id: 'select', label: 'Выбор' }, { id: 'transformer', label: 'ТП' }, { id: 'support', label: 'Опора' },
 { id: 'consumer', label: 'Потребитель' }, { id: 'connect', label: 'Соединить' },
];

export function App() {
 const [project, setProject] = useState(createEmptyProject);
 const [tool, setTool] = useState<EditorTool>('select');
 const [selectedId, setSelectedId] = useState<string | null>(null);
 const selected = project.elements.find(item => item.id === selectedId) ?? null;
 const counts = useMemo(() => ({ supports: project.elements.filter(e => e.type === 'support').length, consumers: project.elements.filter(e => e.type === 'consumer').length }), [project.elements]);

 const addElement = (x: number, y: number) => {
  if (tool !== 'transformer' && tool !== 'support' && tool !== 'consumer') return;
  const type = tool as NetworkElementType;
  const number = project.elements.filter(e => e.type === type).length + 1;
  const element = createElement(type, x, y, number);
  setProject(p => ({ ...p, elements: [...p.elements, element] }));
  setSelectedId(element.id);
  setTool('select');
 };
 const moveElement = (id: string, x: number, y: number) => setProject(p => ({ ...p, elements: p.elements.map(e => e.id === id ? { ...e, x, y } : e) }));
 const connectElements = (from: string, to: string) => {
  if (project.segments.some(s => (s.from === from && s.to === to) || (s.from === to && s.to === from))) return;
  setProject(p => ({ ...p, segments: [...p.segments, { id: crypto.randomUUID(), from, to, lengthM: 50, sip: 'СИП-4 4×50' }] }));
 };
 const updateSelected = (patch: Partial<NetworkElement>) => setProject(p => ({ ...p, elements: p.elements.map(e => e.id === selectedId ? { ...e, ...patch } : e) }));
 const deleteSelected = () => {
  if (!selectedId) return;
  setProject(p => ({ ...p, elements: p.elements.filter(e => e.id !== selectedId), segments: p.segments.filter(s => s.from !== selectedId && s.to !== selectedId) }));
  setSelectedId(null);
 };

 return <main className="application-shell">
  <header className="topbar">
   <div className="brand"><div className="brand-mark"><Cable size={19}/></div><div><strong>КабельПро</strong><span>ВЛИ 0,4 кВ</span></div></div>
   <div className="project-name">{project.name} <span className="save-state">● Локальный сеанс</span></div>
   <div className="top-actions"><button className="icon-button" title="Открыть проект"><FolderOpen size={17}/></button><button className="icon-button" title="Сохранить проект"><Save size={17}/></button><button className="neutral-button"><ShieldCheck size={16}/> Проверить проект</button><button className="accent-button"><Activity size={16}/> Выполнить расчёт</button></div>
  </header>
  <nav className="menu-bar"><div className="menu-items"><span>Файл</span><span>Правка</span><span>Вид</span><span>Расчёт</span><span>Справка</span></div><div className="project-status"><i/> Проект не рассчитан</div></nav>
  <nav className="section-tabs">{tabs.map((tab,i)=><button key={tab} className={i===0?'section-tab active':'section-tab'}>{tab}</button>)}</nav>
  <section className="workspace">
   <aside className="side-panel left-panel">
    <section className="panel-section source-section"><div className="panel-heading"><span>ИСХОДНЫЕ ДАННЫЕ</span><Settings size={15}/></div><div className="field-group">
     <label>Номинальное напряжение, В</label><input defaultValue="400"/><label>Система заземления</label><input defaultValue="TN-C"/><label>Температура окружающего воздуха, °C</label><input defaultValue="25"/>
    </div></section>
    <section className="panel-section tree-section"><div className="panel-heading"><span>СТРУКТУРА СЕТИ</span><Network size={15}/></div>
     <div className="tree-summary">Элементов: {project.elements.length} · Участков: {project.segments.length}</div>
     {project.elements.length===0 ? <div className="tree-empty">Добавьте ТП, опоры и потребителей с помощью панели инструментов.</div> :
      <div className="tree-list">{project.elements.map(e=><button key={e.id} className={selectedId===e.id?'tree-item selected':'tree-item'} onClick={()=>setSelectedId(e.id)}><span className="tree-type">{e.type==='transformer'?'ТП':e.type==='support'?'ОПОРА':'ЭП'}</span><span>{e.label}</span></button>)}</div>}
     <div className="tree-foot">Опор: {counts.supports} · Потребителей: {counts.consumers}</div>
    </section>
   </aside>
   <section className="drawing-area">
    <div className="drawing-toolbar"><div className="toolbar-group">{tools.map(t=><button key={t.id} className={tool===t.id?'tool-active':''} onClick={()=>setTool(t.id)}>{t.label}</button>)}</div><div className="toolbar-group"><span>{project.elements.length} эл. / {project.segments.length} уч.</span></div></div>
    <SchematicEditor project={project} tool={tool} selectedId={selectedId} onSelect={setSelectedId} onAdd={addElement} onMove={moveElement} onConnect={connectElements}/>
    <div className="canvas-footer"><span>Схема проекта</span><span>Участок при соединении создаётся с длиной 50 м — её можно изменить в свойствах</span></div>
   </section>
   <aside className="side-panel right-panel"><div className="right-tabs"><button className="selected">Свойства</button><button>Результаты</button><button>Проверки</button><button>Замечания</button></div>
    {selected ? <div className="properties-form"><div className="panel-heading">ПАРАМЕТРЫ ЭЛЕМЕНТА</div><label>Обозначение</label><input value={selected.label} onChange={e=>updateSelected({label:e.target.value})}/><label>Тип элемента</label><input value={selected.type==='transformer'?'Трансформаторная подстанция':selected.type==='support'?'Опора':'Потребитель'} readOnly/>
     {selected.type==='support' && <><label>Конструкция опоры</label><select value={selected.supportType ?? 'single'} onChange={e=>updateSelected({supportType:e.target.value as SupportType})}>{Object.entries(SUPPORT_TYPE_LABELS).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></>}
     {selected.type==='transformer' && <><label>Мощность ТП, кВА</label><input type="number" min="0" value={selected.transformerPowerKva ?? 100} onChange={e=>updateSelected({transformerPowerKva:Number(e.target.value)})}/><label>Напряжение, кВ</label><input type="number" min="0" step="0.01" value={selected.voltageKv ?? 0.4} onChange={e=>updateSelected({voltageKv:Number(e.target.value)})}/><label>Положение подписи X, мм</label><input type="number" value={selected.captionX ?? 0} onChange={e=>updateSelected({captionX:Number(e.target.value)})}/><label>Положение подписи Y, мм</label><input type="number" value={selected.captionY ?? 48} onChange={e=>updateSelected({captionY:Number(e.target.value)})}/></>}
     {selected.type==='consumer' && <><label>Смещение обозначения X, мм</label><input type="number" value={selected.symbolOffsetX ?? 62} onChange={e=>updateSelected({symbolOffsetX:Number(e.target.value)})}/><label>Смещение обозначения Y, мм</label><input type="number" value={selected.symbolOffsetY ?? 0} onChange={e=>updateSelected({symbolOffsetY:Number(e.target.value)})}/> <label>Мощность, кВт</label><input type="number" min="0" step="0.1" value={selected.powerKw ?? 0} onChange={e=>updateSelected({powerKw:Number(e.target.value)})}/><label>Фаза</label><select value={selected.phase ?? 'A'} onChange={e=>updateSelected({phase:e.target.value as NetworkElement['phase']})}><option value="A">A</option><option value="B">B</option><option value="C">C</option><option value="ABC">ABC</option></select></>}
     <button className="delete-button" onClick={deleteSelected}><Trash2 size={14}/> Удалить элемент</button>
    </div> : <div className="properties-empty"><FileText size={25}/><strong>Элемент не выбран</strong><span>Выберите элемент на схеме или в дереве сети, чтобы просмотреть и изменить его свойства.</span></div>}
   </aside>
  </section>
  <footer className="statusbar"><span><i className="status-dot"/> Редактор схемы активен</span><span>Расчётное ядро: в разработке</span><span>Участков: {project.segments.length}</span></footer>
 </main>;
}