import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Circle, ArrowRight } from 'lucide-react';

export const GetStartedProgress = () => {
  const steps = [
    { id: 1, title: 'Complete Profile', completed: true, description: 'Add personal information' },
    { id: 2, title: 'Verify Identity', completed: true, description: 'Upload ID documents' },
    { id: 3, title: 'Enable 2FA', completed: false, description: 'Add extra security' },
    { id: 4, title: 'Make First Deposit', completed: false, description: 'Add funds to your account' },
    { id: 5, title: 'Place First Trade', completed: false, description: 'Execute your first trade' },
  ];

  const completedSteps = steps.filter(step => step.completed).length;
  const progressPercentage = (completedSteps / steps.length) * 100;

  return (
    <Card className="bg-gray-900 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <ArrowRight className="h-5 w-5" />
          Get Started Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-300">Setup Progress</span>
            <span className="text-yellow-400 font-medium">{completedSteps}/{steps.length} completed</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <div className="space-y-3">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-800">
              <div className="flex-shrink-0">
                {step.completed ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <Circle className="h-5 w-5 text-gray-500" />
                )}
              </div>
              <div className="flex-1">
                <h4 className={`font-medium ${step.completed ? 'text-white' : 'text-gray-400'}`}>
                  {step.title}
                </h4>
                <p className="text-sm text-gray-500">{step.description}</p>
              </div>
              {!step.completed && index === completedSteps && (
                <div className="px-3 py-1 bg-yellow-500 text-black text-xs font-medium rounded-full">
                  Next
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
