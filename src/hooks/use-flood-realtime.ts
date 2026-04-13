'use client';

import { useEffect, useCallback, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useFloodStore } from '@/lib/flood-store';
import { SensorReading, AlertData } from '@/lib/flood-store';

interface SocketEvents {
  'initial-data': (data: { sensors: SensorReading[]; alerts: AlertData[]; timestamp: string }) => void;
  'sensor-update': (data: { readings: SensorReading[]; timestamp: string }) => void;
  'alert-update': (data: { alerts: AlertData[]; timestamp: string; isTest?: boolean }) => void;
  connect: () => void;
  disconnect: () => void;
}

export function useFloodRealtime() {
  const socketRef = useRef<Socket | null>(null);
  const { 
    setSensorReadings, 
    setAlerts, 
    addAlert,
    setLastUpdate,
    setLoading 
  } = useFloodStore();

  useEffect(() => {
    // Connect to websocket server
    const socket = io('/?XTransformPort=3003', {
      transports: ['websocket', 'polling'],
      forceNew: true,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      timeout: 10000,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Connected to real-time service');
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from real-time service');
    });

    // Handle initial data
    socket.on('initial-data', (data: { sensors: SensorReading[]; alerts: AlertData[]; timestamp: string }) => {
      setSensorReadings(data.sensors.map(s => ({
        ...s,
        timestamp: new Date(s.timestamp)
      })));
      setAlerts(data.alerts.map(a => ({
        ...a,
        timestamp: new Date(a.timestamp)
      })));
      setLastUpdate(new Date());
      setLoading(false);
    });

    // Handle sensor updates
    socket.on('sensor-update', (data: { readings: SensorReading[]; timestamp: string }) => {
      setSensorReadings(data.readings.map(s => ({
        ...s,
        timestamp: new Date(s.timestamp)
      })));
      setLastUpdate(new Date());
    });

    // Handle alert updates
    socket.on('alert-update', (data: { alerts: AlertData[]; timestamp: string; isTest?: boolean }) => {
      data.alerts.forEach(alert => {
        addAlert({
          ...alert,
          timestamp: new Date(alert.timestamp)
        });
      });
    });

    return () => {
      socket.disconnect();
    };
  }, [setSensorReadings, setAlerts, addAlert, setLastUpdate, setLoading]);

  const requestSensorData = useCallback(() => {
    socketRef.current?.emit('request-sensor-data');
  }, []);

  const requestAlerts = useCallback(() => {
    socketRef.current?.emit('request-alerts');
  }, []);

  const triggerTestAlert = useCallback(() => {
    socketRef.current?.emit('trigger-test-alert');
  }, []);

  return {
    requestSensorData,
    requestAlerts,
    triggerTestAlert,
  };
}
