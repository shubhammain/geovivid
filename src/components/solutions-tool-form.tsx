'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Zap } from 'lucide-react';
import { categorizeServiceDescriptionAction } from '@/app/actions';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const formSchema = z.object({
  serviceDescription: z.string().min(20, 'Please provide a more detailed description (at least 20 characters).').max(500, 'Description is too long (max 500 characters).'),
});

type FormValues = z.infer<typeof formSchema>;

type CategorizationResult = {
  category: string;
  confidence: number;
};

export function SolutionsToolForm({ sectors }: { sectors: string[] }) {
  const [result, setResult] = useState<CategorizationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      serviceDescription: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const res = await categorizeServiceDescriptionAction({
      serviceDescription: values.serviceDescription,
      sectors,
    });

    setIsLoading(false);

    if (res.error) {
      setError(res.error);
    } else if (res.data) {
      setResult(res.data);
    }
  }

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle>Solutions Categorizer</CardTitle>
        <CardDescription>Enter a service description below.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="serviceDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Your Service Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'We provide drone-based crop monitoring for farmers to detect pest infestations early.'"
                      className="min-h-[120px] resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Categorizing...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-4 w-4" />
                  Categorize with AI
                </>
              )}
            </Button>
          </form>
        </Form>
        
        {error && (
            <Alert variant="destructive" className="mt-6">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                    An error occurred: {error}
                </AlertDescription>
            </Alert>
        )}

        {result && (
          <div className="mt-6 space-y-4 text-center">
            <p className="text-sm text-muted-foreground">Our AI suggests this sector for your service:</p>
            <div className="flex flex-col items-center gap-2">
                <Badge variant="default" className="text-lg px-4 py-2">{result.category}</Badge>
                <div className="w-full max-w-xs mx-auto pt-2">
                    <div className="flex justify-between mb-1">
                        <span className="text-xs font-medium text-muted-foreground">Confidence</span>
                        <span className="text-xs font-medium text-primary-foreground">{(result.confidence * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={result.confidence * 100} className="h-2" />
                </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
