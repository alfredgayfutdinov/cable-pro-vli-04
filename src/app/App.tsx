import { Activity, Cable, FileText, FolderOpen, Network, Save, Settings, ShieldCheck, Undo2, Redo2 } from 'lucide-react';

const navItems = ['Схема', 'Расчёты', 'Таблицы', 'Отчёт', 'Настройки'];

export function App() {
  return (
    <main className="application-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><Cable size={19} /></div>
          <div><strong>КабельПро</strong><span>ВЛИ 0,4 кВ</span></div>
        </div>
        <div className="project-name">Новый проект 1 <span className="save-state">● Сохранено</span></div>
        <div className="top-actions">
          <button className="icon-button" aria-label="Открыть проект"><FolderOpen size={17} /></button>
          <button className="icon-button" aria-label="Сохранить проект"><Save size={17} /></button>
          <button className="icon-button" aria-label="Отменить"><Undo2 size={17} /></button>
          <button className="icon-button" aria-label="Повторить"><Redo2 size={17} /></button>
          <button className="neutral-button"><ShieldCheck size={16} /> Проверить проект</button>
          <button className="accent-button"><Activity size={16} /> Выполнить расчёт</button>
        </div>
      </header>

      <nav className="menu-bar" aria-label="Главное меню">
        <div className="menu-items"><span>Файл</span><span>Правка</span><span>Вид</span><span>Расчёт</span><span>Справка</span></div>
        <div className="project-status"><i /> Проект не рассчитан</div>
      </nav>

      <nav className="section-tabs" aria-label="Разделы приложения">
        {navItems.map((item, index) => <button className={index === 0 ? 'section-tab active' : 'section-tab'} key={item}>{item}</button>)}
      </nav>

      <section className="workspace">
        <aside className="side-panel left-panel">
          <section className="panel-section source-section">
            <div className="panel-heading"><span>ИСХОДНЫЕ ДАННЫЕ</span><Settings size={15} /></div>
            <div className="field-group">
              <label>Номинальное напряжение, В</label><input value="400" readOnly />
              <label>Система заземления</label><input value="TN-C" readOnly />
              <label>Температура окружающего воздуха, °C</label><input value="25" readOnly />
            </div>
          </section>
          <section className="panel-section tree-section">
            <div className="panel-heading"><span>СТРУКТУРА СЕТИ</span><Network size={15} /></div>
            <div className="tree-empty">Проект пока не содержит элементов сети.</div>
          </section>
        </aside>

        <section className="drawing-area">
          <div className="drawing-toolbar">
            <div className="toolbar-group"><button>Выбор</button><button>Опора</button><button>Участок</button><button>Потребитель</button><button>Связь</button></div>
            <div className="toolbar-group"><button>−</button><span>100%</span><button>+</button><button>Вписать</button></div>
          </div>
          <div className="canvas">
            <div className="canvas-empty">
              <div className="canvas-icon"><Network size={27} /></div>
              <strong>Рабочая область схемы</strong>
              <span>Добавьте источник питания и элементы сети, чтобы начать построение ВЛИ.</span>
            </div>
          </div>
          <div className="canvas-footer"><span>Схема: пустой проект</span><span>Масштаб 100%</span></div>
        </section>

        <aside className="side-panel right-panel">
          <div className="right-tabs"><button className="selected">Свойства</button><button>Результаты</button><button>Проверки</button><button>Замечания</button></div>
          <div className="properties-empty"><FileText size={25} /><strong>Элемент не выбран</strong><span>Выберите элемент на схеме или в дереве сети, чтобы просмотреть его свойства.</span></div>
        </aside>
      </section>

      <footer className="statusbar"><span><i className="status-dot" /> Готово</span><span>Расчётное ядро: не запускалось</span><span>Единицы: В · А · кВт · м · мм²</span></footer>
    </main>
  );
}