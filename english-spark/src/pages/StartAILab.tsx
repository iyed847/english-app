import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { aiTools } from '@/lib/ai-tools';

const toolRoutes = aiTools.reduce((acc, tool) => {
  const toolName = tool.title.replace(/_title$/, '');
  acc[toolName] = `/ai-lab/${toolName.replace(/_/g, '-')}`;
  return acc;
}, {} as { [key: string]: string });

export default function StartAILab() {
  const { toolName } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (toolName && toolRoutes[toolName]) {
      navigate(toolRoutes[toolName]);
    } else {
      navigate('/not-found');
    }
  }, [toolName, navigate]);

  return null;
}
