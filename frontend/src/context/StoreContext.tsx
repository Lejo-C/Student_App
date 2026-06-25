import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Task = {
  id: string;
  title: string;
  time: string;
  difficulty: string;
  tag1?: string;
  tag2?: string;
  completed: boolean;
  type: 'active' | 'break' | 'future';
};

export type BlockedApp = {
  id: string;
  name: string;
  category: string;
  icon: string;
  color: string;
  bgColor: string;
  enabled: boolean;
};

interface StoreContextData {
  tasks: Task[];
  apps: BlockedApp[];
  addTask: (task: Omit<Task, 'id' | 'completed' | 'type'>) => void;
  toggleApp: (id: string) => void;
  markTaskCompleted: (id: string) => void;
}

const defaultApps: BlockedApp[] = [
  { id: '1', name: 'Instagram', category: 'Social Media', icon: 'Camera', color: '#E1306C', bgColor: '#F0EBEB', enabled: true },
  { id: '2', name: 'TikTok', category: 'Entertainment', icon: 'Music', color: '#000000', bgColor: '#E8F0F2', enabled: true },
  { id: '3', name: 'Discord', category: 'Communication', icon: 'MessageSquare', color: '#5865F2', bgColor: '#EBEDF9', enabled: false },
  { id: '4', name: 'YouTube', category: 'Videos', icon: 'PlaySquare', color: '#FF0000', bgColor: '#FFEBEE', enabled: true },
  { id: '5', name: 'Reddit', category: 'Social Media', icon: 'Smile', color: '#FF4500', bgColor: '#FFF0E8', enabled: false },
];

const defaultTasks: Task[] = [
  {
    id: 't1',
    title: 'Data Structures Assignment',
    time: '2:00 PM - 3:30 PM',
    difficulty: 'Hard',
    completed: false,
    type: 'active',
  },
  {
    id: 't2',
    title: 'Break Time',
    time: '4:00 PM - 4:15 PM',
    difficulty: 'Unlocked',
    completed: false,
    type: 'break',
  },
  {
    id: 't3',
    title: 'Read Chapter 1',
    time: '4:15 PM - 5:00 PM',
    difficulty: 'Easy',
    tag1: '#Psychology',
    tag2: '#Reading',
    completed: false,
    type: 'future',
  },
];

const StoreContext = createContext<StoreContextData | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(defaultTasks);
  const [apps, setApps] = useState<BlockedApp[]>(defaultApps);

  const addTask = (taskDetails: Omit<Task, 'id' | 'completed' | 'type'>) => {
    const newTask: Task = {
      ...taskDetails,
      id: Math.random().toString(36).substring(7),
      completed: false,
      type: 'future',
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const toggleApp = (id: string) => {
    setApps((prev) => prev.map((app) => (app.id === id ? { ...app, enabled: !app.enabled } : app)));
  };

  const markTaskCompleted = (id: string) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, completed: true } : task)));
  };

  return (
    <StoreContext.Provider value={{ tasks, apps, addTask, toggleApp, markTaskCompleted }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
