import './App.css';
import DataViewer from './components/DataViewer';


export default function App() {
  return (
    <div>
      <h3>Успешный запрос</h3>
      <DataViewer url="https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json" />

      <h3>Ошибка</h3>
      <DataViewer url="https://example.com/wrong-url" />
    </div>
  );
}
