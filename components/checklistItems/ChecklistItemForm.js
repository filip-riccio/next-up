import ResourceForm from "@/components/ui/ResourceForm";
import FormField from "@/components/ui/FormField";

export default function ChecklistItemForm({
  initialValues,
  submitLabel,
  cancelHref,
}) {
  return (
    <ResourceForm submitLabel={submitLabel} cancelHref={cancelHref}>
      <FormField label="Item">
        <input name="label" defaultValue={initialValues.label} required />
      </FormField>
    </ResourceForm>
  );
}
