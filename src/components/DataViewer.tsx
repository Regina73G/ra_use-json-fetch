import { useJsonFetch } from '../useJsonFetch';

interface DataViewerProps {
  url: string;
}

export default function DataViewer({url}: DataViewerProps) {
  const [data, loading, error] = useJsonFetch(url, {});

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>{error as string}</p>;

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}