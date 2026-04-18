import { useForm } from '@tanstack/react-form';
import {
  permissionSchema,
  type TPermissionSchema
} from '../schemas/permission.schema';
import {
  FieldGroup,
  FieldLabel,
  Field,
  FieldError
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ThreeDot } from 'react-loading-indicators';

interface PermissionFormProps {
  initialValues?: TPermissionSchema;
  isLoading: boolean;
  onSubmit: (value: TPermissionSchema) => Promise<void>;
}
export function PermissionForm({
  initialValues,
  isLoading,
  onSubmit
}: PermissionFormProps) {
  const form = useForm({
    defaultValues: initialValues || {
      module: '',
      action: '',
      description: ''
    },
    onSubmit: async ({ value }) => {
      await onSubmit(value);
    },
    validators: {
      onChange: permissionSchema
    }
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
          name="module"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Module</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Module"
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Field
          name="action"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Action</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Action"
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
