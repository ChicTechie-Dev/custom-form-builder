import { useState } from 'react';
import { FileText, Plus, List } from 'lucide-react';
import FormBuilder from './components/FormBuilder';
import FormViewer from './components/FormViewer';

type View = 'home' | 'builder' | 'viewer';

function App() {
  const [view, setView] = useState<View>('home');
  const [currentFormId, setCurrentFormId] = useState<string | null>(null);

  const handleFormCreated = (formId: string) => {
    setCurrentFormId(formId);
    setView('viewer');
  };

  const handleBackToHome = () => {
    setView('home');
    setCurrentFormId(null);
  };

  if (view === 'viewer' && currentFormId) {
    return <FormViewer formId={currentFormId} onBack={handleBackToHome} />;
  }

  if (view === 'builder') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Form Builder</h1>
              <p className="text-slate-600">Drag and drop fields to create your custom form</p>
            </div>
            <button
              onClick={handleBackToHome}
              className="px-4 py-2 text-slate-600 hover:text-slate-900 font-medium"
            >
              ← Back
            </button>
          </div>
          <FormBuilder onFormCreated={handleFormCreated} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2djguNjg0YzAgLjk4Ni4yIDEuOTIuNTY1IDIuNzhhMTIgMTIgMCAwIDEtMi45MDYgMTMuMzg0bC0xLjYxMyAxLjYxM2ExMiAxMiAwIDAgMS0xMy4zODQgMi45MDZBOC4wMDcgOC4wMDcgMCAwIDEgMTYgMzZoOC42ODRjLjk4NiAwIDEuOTIuMiAyLjc4LjU2NWExMiAxMiAwIDAgMSAxMy4zODQtMi45MDZsMS42MTMtMS42MTNhMTIgMTIgMCAwIDEgMi45MDYtMTMuMzg0QTguMDA3IDguMDA3IDAgMCAxIDQ0IDE2aC04LjY4NHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-500 rounded-2xl mb-6 shadow-2xl">
            <FileText className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">
            Form Builder Studio
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Create, customize, and share beautiful forms in minutes. Drag, drop, and design with complete control.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full">
          <button
            onClick={() => setView('builder')}
            className="group relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <Plus className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Create New Form</h3>
                <p className="text-slate-600">
                  Start from scratch and build a custom form with our intuitive drag-and-drop interface.
                </p>
              </div>
            </div>
            <div className="absolute bottom-8 right-8 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
              →
            </div>
          </button>

          <button
            className="group relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 opacity-75 cursor-not-allowed"
            disabled
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                <List className="w-6 h-6 text-slate-400" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-xl font-bold text-slate-900 mb-2">My Forms</h3>
                <p className="text-slate-600">
                  View and manage all your created forms. Coming soon.
                </p>
              </div>
            </div>
          </button>
        </div>

        <div className="mt-16 flex items-center gap-12 text-slate-400">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">Unlimited</div>
            <div className="text-sm">Forms</div>
          </div>
          <div className="w-px h-12 bg-slate-700"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">7+</div>
            <div className="text-sm">Field Types</div>
          </div>
          <div className="w-px h-12 bg-slate-700"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">100%</div>
            <div className="text-sm">Free</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
