import { useForm } from '@tanstack/react-form';
import { roleSchema, type TRoleSchema } from '../schemas/role.schema';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ThreeDot } from 'react-loading-indicators';

interface RoleFormProps {
  initialValues?: TRoleSchema;
  onSubmit: (value: TRoleSchema) => Promise<void>;
  isLoading: boolean;
}
export function RoleForm({
  initialValues,
  onSubmit,
  isLoading,
}: RoleFormProps) {
  const form = useForm({
    defaultValues: initialValues || {
      name: '',
      description: '',
    },
    onSubmit: async ({ value }) => {
      await onSubmit(value);
    },
    validators: {
      onChange: roleSchema,
    },
  });

  return (
    <form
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
                  placeholder="name"
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Field
          name="description"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                <Textarea
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Description"
                  aria-invalid={isInvalid}
                />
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
