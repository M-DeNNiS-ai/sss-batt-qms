*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body, #root {
  height: 100%;
  width: 100%;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #060E1A;
  color: #F1F5F9;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #060E1A;
}
::-webkit-scrollbar-thumb {
  background: #1E3A5F;
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: #2D5A8E;
}

select option {
  background: #0F1E35;
  color: #CBD5E1;
}

button {
  font-family: inherit;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes barGrow {
  from { width: 0%; }
}
