import { useForm } from '@tanstack/react-form';
import { userSchema, type TUserSchema } from '../schemas/user.schema';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ThreeDot } from 'react-loading-indicators';
import { useGetRolesList } from '@/features/role/hooks/role.query';
import type { IRole } from '@/types';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export interface UserFormProps {
  initialValues?: TUserSchema;
  onSubmit: (value: TUserSchema) => Promise<void>;
  isLoading: boolean;
}
export function UserForm({
  initialValues,
  onSubmit,
  isLoading,
}: UserFormProps) {
  const isEdit = !!initialValues;
  const [showPassword, setShowPassword] = useState(false);

  const { data: roles, isLoading: isLoadingRoles } = useGetRolesList();

  const form = useForm({
    defaultValues: initialValues || {
      name: '',
      phone: '',
      email: '',
      roleId: '',
      password: '',
    },
    onSubmit: async ({ value }) => {
      await onSubmit(value);
    },
    validators: {
      onChange: userSchema(isEdit ? 'update' : 'create'),
    },
  });
  return (
    <form
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="flex flex-col gap-4 px-4"
    >
      <FieldGroup>
        <form.Field
          name="name"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => {
                    const value = e.target.value;
                    const cleaned = value.replace(/[^a-zA-Z0-9\s]/g, '');
                    field.handleChange(cleaned);
                  }}
                  placeholder="Name"
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Field
          name="phone"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Phone"
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
        <form.Field
          name="email"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Email"
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        {!isEdit && (
          <form.Field
            name="password"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <div className="relative">
                    <Input
                      id={field.name}
                      name={field.name}
                      autoComplete="new-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="********"
                      className="w-full pr-10"
                      value={field.state.value}
                      onChange={(e) => {
                        const value = e.target.value;
                        const cleaned = value.replace(
                          /[\u{1F600}-\u{1F64F}|\u{1F300}-\u{1F5FF}|\u{1F680}-\u{1F6FF}|\u{1F1E0}-\u{1F1FF}]/gu,
                          '',
                        );
                        field.handleChange(cleaned);
                      }}
                    />

                    <button
                      type="button"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          />
        )}

        <form.Field
          name="roleId"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Role</FieldLabel>
                <Select
                  name={field.name}
                  value={field.state.value}
                  onValueChange={field.handleChange}
                  disabled={isLoadingRoles}
                >
                  <SelectTrigger aria-invalid={isInvalid}>
                    <SelectValue
                      placeholder={
                        isLoadingRoles ? 'Loading roles...' : 'Select a role'
                      }
                    />
                  </SelectTrigger>

                  {/* ✅ Fix: SelectContent wraps the entire list */}
                  <SelectContent className="select-content">
                    {roles?.map((role: IRole) => (
                      <SelectItem key={role.id} value={role.id}>
                        {role.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
      </FieldGroup>
      <Field orientation="horizontal">
        <Button type="button" variant="outline" onClick={() => form.reset()}>
          Reset
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <ThreeDot color={'#fff'} style={{ fontSize: '8px' }} />
          ) : (
            'Submit'
          )}
        </Button>
      </Field>
    </form>
  );
}
