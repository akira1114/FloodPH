'use client';

import { useState } from 'react';
import {
  Bell,
  BellOff,
  Download,
  FileText,
  RefreshCw,
  Settings,
  TestTube,
  Volume2,
  VolumeX,
  CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface QuickActionsProps {
  onRefresh?: () => void;
  onTestAlert?: () => void;
}

export function QuickActions({ onRefresh, onTestAlert }: QuickActionsProps) {
  const [sirenActive, setSirenActive] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showTestDialog, setShowTestDialog] = useState(false);
  const [testSent, setTestSent] = useState(false);

  const handleTestAlert = () => {
    if (onTestAlert) {
      onTestAlert();
    }
    setTestSent(true);
    setTimeout(() => {
      setShowTestDialog(false);
      setTestSent(false);
    }, 1500);
  };

  const handleRefresh = () => {
    if (onRefresh) {
      onRefresh();
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2 p-3 sm:p-6">
        <CardTitle className="text-xs sm:text-sm flex items-center gap-2">
          <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="p-3 sm:p-6 pt-0">
        {/* Responsive Grid */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {/* Test Alert */}
          <Button 
            variant="outline" 
            size="sm" 
            className="h-auto py-2 flex-col gap-0.5 sm:gap-1 px-1 cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-950/30"
            onClick={() => setShowTestDialog(true)}
          >
            <TestTube className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500" />
            <span className="text-[10px] sm:text-xs">Test</span>
          </Button>

          {/* Toggle Siren */}
          <Button
            variant={sirenActive ? 'destructive' : 'outline'}
            size="sm"
            className="h-auto py-2 flex-col gap-0.5 sm:gap-1 px-1 cursor-pointer"
            onClick={() => setSirenActive(!sirenActive)}
          >
            {sirenActive ? (
              <>
                <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="text-[10px] sm:text-xs">Off</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="text-[10px] sm:text-xs">Siren</span>
              </>
            )}
          </Button>

          {/* Toggle Notifications */}
          <Button
            variant={notificationsEnabled ? 'default' : 'outline'}
            size="sm"
            className="h-auto py-2 flex-col gap-0.5 sm:gap-1 px-1 cursor-pointer"
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
          >
            {notificationsEnabled ? (
              <>
                <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="text-[10px] sm:text-xs">On</span>
              </>
            ) : (
              <>
                <BellOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="text-[10px] sm:text-xs">Off</span>
              </>
            )}
          </Button>

          {/* Refresh Data */}
          <Button
            variant="outline"
            size="sm"
            className="h-auto py-2 flex-col gap-0.5 sm:gap-1 px-1 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/30"
            onClick={handleRefresh}
          >
            <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" />
            <span className="text-[10px] sm:text-xs">Refresh</span>
          </Button>

          {/* Export Data */}
          <Button 
            variant="outline" 
            size="sm" 
            className="h-auto py-2 flex-col gap-0.5 sm:gap-1 px-1 cursor-pointer hover:bg-green-50 dark:hover:bg-green-950/30"
            onClick={() => alert('Export feature - Download sensor data as CSV/JSON')}
          >
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500" />
            <span className="text-[10px] sm:text-xs">Export</span>
          </Button>

          {/* Generate Report */}
          <Button 
            variant="outline" 
            size="sm" 
            className="h-auto py-2 flex-col gap-0.5 sm:gap-1 px-1 cursor-pointer hover:bg-purple-50 dark:hover:bg-purple-950/30"
            onClick={() => alert('Report feature - Generate flood status report')}
          >
            <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-500" />
            <span className="text-[10px] sm:text-xs">Report</span>
          </Button>
        </div>

        {/* Alert System Status */}
        <div className="mt-2 p-1.5 sm:p-2 rounded bg-muted">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-[10px] sm:text-xs font-medium">System Active</span>
            </div>
            <Badge variant="outline" className="text-[10px] sm:text-xs">
              {notificationsEnabled ? 'On' : 'Off'}
            </Badge>
          </div>
        </div>

        {/* Test Alert Dialog */}
        <Dialog open={showTestDialog} onOpenChange={setShowTestDialog}>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>{testSent ? 'Test Sent!' : 'Test Alert System'}</DialogTitle>
              <DialogDescription>
                {testSent 
                  ? 'Test alert has been sent successfully to all notification channels.'
                  : 'This will send a test alert to all configured notification channels including SMS, push notifications, and the community siren system.'
                }
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex-col sm:flex-row gap-2">
              {!testSent && (
                <Button variant="outline" onClick={() => setShowTestDialog(false)} className="w-full sm:w-auto">
                  Cancel
                </Button>
              )}
              <Button 
                onClick={handleTestAlert} 
                className="w-full sm:w-auto"
                disabled={testSent}
              >
                {testSent ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Done
                  </>
                ) : (
                  'Send Test Alert'
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
