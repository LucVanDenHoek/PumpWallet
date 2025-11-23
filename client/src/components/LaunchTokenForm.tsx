import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Rocket, ChevronRight, Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertTokenSchema, type InsertToken } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface LaunchTokenFormProps {
  walletAddress: string | null;
  onSubmit: (data: InsertToken) => void;
  isPending: boolean;
}

export function LaunchTokenForm({ walletAddress, onSubmit, isPending }: LaunchTokenFormProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const form = useForm<InsertToken>({
    resolver: zodResolver(insertTokenSchema),
    defaultValues: {
      name: "",
      symbol: "",
      description: "",
      supply: "1000000",
      imageUrl: "",
      creatorAddress: walletAddress || "",
    },
  });

  const handleSubmit = (data: InsertToken) => {
    onSubmit({ ...data, creatorAddress: walletAddress || "" });
  };

  const nextStep = async () => {
    let fieldsToValidate: (keyof InsertToken)[] = [];
    if (step === 1) fieldsToValidate = ['name', 'symbol'];
    if (step === 2) fieldsToValidate = ['description', 'supply'];

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid && step < totalSteps) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-serif text-3xl flex items-center gap-2">
          <Rocket className="h-8 w-8 text-primary" />
          Launch Your Token
        </CardTitle>
        <CardDescription>
          Create and deploy your token in just a few steps
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Step {step} of {totalSteps}</span>
            <span className="text-muted-foreground">{Math.round((step / totalSteps) * 100)}% Complete</span>
          </div>
          <Progress value={(step / totalSteps) * 100} className="h-2" />
        </div>

        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 h-1 rounded-full transition-colors ${
                s <= step ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    1
                  </div>
                  <h3 className="font-serif text-xl">Basic Information</h3>
                </div>

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Token Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Super Pump Token" {...field} data-testid="input-token-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="symbol"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Token Symbol</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., PUMP" className="uppercase" {...field} data-testid="input-token-symbol" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    2
                  </div>
                  <h3 className="font-serif text-xl">Token Details</h3>
                </div>

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell people about your token..."
                          className="min-h-32 resize-none"
                          {...field}
                          data-testid="input-token-description"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="supply"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Total Supply</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="1000000"
                          {...field}
                          data-testid="input-token-supply"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    3
                  </div>
                  <h3 className="font-serif text-xl">Review & Launch</h3>
                </div>

                <div className="rounded-lg border bg-card p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Token Name</span>
                    <span className="font-semibold">{form.watch('name')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Symbol</span>
                    <span className="font-mono font-semibold">{form.watch('symbol')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Supply</span>
                    <span className="font-semibold tabular-nums">{parseFloat(form.watch('supply')).toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t">
                    <span className="text-muted-foreground text-sm">Description</span>
                    <p className="mt-1 text-sm">{form.watch('description')}</p>
                  </div>
                </div>

                <div className="rounded-lg bg-muted p-4">
                  <p className="text-sm text-muted-foreground">
                    By launching this token, you agree to the platform terms. Your token will be immediately available for trading.
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              {step > 1 && (
                <Button type="button" onClick={prevStep} variant="outline" className="flex-1">
                  Back
                </Button>
              )}
              {step < totalSteps ? (
                <Button type="button" onClick={nextStep} className="flex-1" data-testid="button-next-step">
                  Next
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button type="submit" className="flex-1" disabled={isPending} data-testid="button-launch-token-submit">
                  {isPending ? 'Launching...' : (
                    <>
                      <Rocket className="h-4 w-4 mr-2" />
                      Launch Token
                    </>
                  )}
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
