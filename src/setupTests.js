// Configuración de pruebas para Vitest y Testing Library
import '@testing-library/jest-dom';

// Mock de fetch global para las pruebas
global.fetch = vi.fn();

// Limpiar mocks después de cada prueba
afterEach(() => {
  vi.clearAllMocks();
});
