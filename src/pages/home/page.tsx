
import { useState } from 'react';

export default function Home() {
  const [catalogLoaded, setCatalogLoaded] = useState(false);
  const [salesLoaded, setSalesLoaded] = useState(false);
  const [catalogError, setCatalogError] = useState(false);
  const [salesError, setSalesError] = useState(false);

  const handleCatalogLoad = () => setCatalogLoaded(true);
  const handleSalesLoad = () => setSalesLoaded(true);
  const handleCatalogError = () => {
    setCatalogError(true);
    setCatalogLoaded(false);
  };
  const handleSalesError = () => {
    setSalesError(true);
    setSalesLoaded(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              System PPP
            </h1>
            <p className="text-lg text-gray-600">
              Katalog sprzętu i sklep sprzedaży w jednym miejscu
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Katalog Sprzętu */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-blue-600 text-white p-4">
              <h2 className="text-xl font-semibold flex items-center">
                <i className="ri-database-2-line mr-2"></i>
                Katalog Sprzętu
              </h2>
              <p className="text-blue-100 mt-1">
                Przeglądaj dostępny sprzęt i wyposażenie
              </p>
            </div>
            <div className="p-4 relative">
              {!catalogLoaded && !catalogError && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <i className="ri-loader-4-line text-4xl text-blue-600 animate-spin mb-4"></i>
                    <p className="text-gray-600">Ładowanie katalogu...</p>
                  </div>
                </div>
              )}
              {catalogError && (
                <div className="absolute inset-0 flex items-center justify-center bg-red-50 rounded-lg">
                  <div className="text-center p-8">
                    <i className="ri-error-warning-line text-4xl text-red-600 mb-4"></i>
                    <p className="text-red-600 mb-4">Nie można załadować katalogu</p>
                    <a
                      href="https://ofertnik.org/client-catalog"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-external-link-line mr-2"></i>
                      Otwórz w nowej karcie
                    </a>
                  </div>
                </div>
              )}
              <iframe
                src="https://ofertnik.org/client-catalog?embed=true"
                width="100%"
                height="600"
                frameBorder="0"
                className="border border-gray-200 rounded-lg"
                title="Katalog Sprzętu PPP"
                onLoad={handleCatalogLoad}
                onError={handleCatalogError}
                sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
              />
            </div>
          </div>

          {/* Sklep Sprzedaży */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-green-600 text-white p-4">
              <h2 className="text-xl font-semibold flex items-center">
                <i className="ri-shopping-cart-2-line mr-2"></i>
                Sklep Sprzedaży
              </h2>
              <p className="text-green-100 mt-1">
                Dokonuj zakupów i zarządzaj zamówieniami
              </p>
            </div>
            <div className="p-4 relative">
              {!salesLoaded && !salesError && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <i className="ri-loader-4-line text-4xl text-green-600 animate-spin mb-4"></i>
                    <p className="text-gray-600">Ładowanie sklepu...</p>
                  </div>
                </div>
              )}
              {salesError && (
                <div className="absolute inset-0 flex items-center justify-center bg-red-50 rounded-lg">
                  <div className="text-center p-8">
                    <i className="ri-error-warning-line text-4xl text-red-600 mb-4"></i>
                    <p className="text-red-600 mb-4">Nie można załadować sklepu</p>
                    <a
                      href="https://ofertnik.org/client-sales"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-external-link-line mr-2"></i>
                      Otwórz w nowej karcie
                    </a>
                  </div>
                </div>
              )}
              <iframe
                src="https://ofertnik.org/client-sales?embed=true"
                width="100%"
                height="600"
                frameBorder="0"
                className="border border-gray-200 rounded-lg"
                title="Sklep Sprzedaży PPP"
                onLoad={handleSalesLoad}
                onError={handleSalesError}
                sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <i className="ri-links-line mr-2"></i>
            Szybkie linki
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <a
              href="https://ofertnik.org/client-catalog"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <i className="ri-external-link-line text-blue-600 mr-3"></i>
              <div>
                <div className="font-medium text-blue-900">Katalog - pełna wersja</div>
                <div className="text-sm text-blue-600">Otwórz w nowej karcie</div>
              </div>
            </a>
            <a
              href="https://ofertnik.org/client-sales"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors cursor-pointer"
            >
              <i className="ri-external-link-line text-green-600 mr-3"></i>
              <div>
                <div className="font-medium text-green-900">Sklep - pełna wersja</div>
                <div className="text-sm text-green-600">Otwórz w nowej karcie</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <i className="ri-computer-line text-2xl mr-2"></i>
            <span className="text-xl font-semibold">System PPP</span>
          </div>
          <p className="text-gray-400">
            Kompleksowe rozwiązanie dla katalogowania i sprzedaży sprzętu
          </p>
        </div>
      </footer>
    </div>
  );
}
