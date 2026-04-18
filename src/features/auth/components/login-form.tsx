import { FieldInfo } from '@/components/common/field-info';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from '@tanstack/react-form';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { loginSchema } from '../schemas/auth.schema';
import { useLogin } from '../hooks/auth.query';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';
import { useNavigate } from 'react-router';
import { ThreeDot } from 'react-loading-indicators';

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate, isPending } = useLogin();
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: {
      email: '',
      password: ''
    },
    onSubmit: async ({ value }) => {
      mutate(value, {
        onSuccess: () => {
          navigate('/');
        },
        onError: (error) => {
          const axiosError = error as AxiosError<{ message?: string }>;
          const message =
            axiosError?.response?.data?.message ?? axiosError.message;
          toast.error(message);
        }
      });
    },
    validators: {
      onChange: loginSchema
    }
  });
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <div className="flex flex-col gap-6">
              <form.Field name="email">
                {(field) => (
                  <>
                    <div className="grid gap-3">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="text"
                        placeholder="m@example.com"
                        onChange={(e) => {
                          field.handleChange(e.target.value);
                        }}
                      />
                      <FieldInfo field={field} />
                    </div>
                  </>
                )}
              </form.Field>

              <form.Field name="password">
                {(field) => (
                  <div className="grid gap-2">
                    <Label htmlFor="password">
                      Password <span className="text-destructive">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="********"
                        className="w-full pr-10"
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                      />

                      <button
                        type="button"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        {showPassword ? (
                          <Eye size={18} />
                        ) : (
                          <EyeOff size={18} />
                        )}
                      </button>
                    </div>
                    <FieldInfo field={field} />
                  </div>
                )}
              </form.Field>

              <form.Subscribe selector={(state) => [state.canSubmit]}>
                {([canSubmit]) => (
                  <div className="flex flex-col gap-3">
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={!canSubmit}
                    >
                      {isPending ? (
                        <ThreeDot
                          variant="bounce"
                          color="#fff"
                          size="small"
                          text=""
                          textColor=""
                          style={{ fontSize: '8px' }}
                        />
                      ) : (
                        'Login'
                      )}
                    </Button>
                  </div>
                )}
              </form.Subscribe>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
