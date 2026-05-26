import Card from "./Card";
import InputField from "./InputField";
import SelectField from "./SelectField";
import Button from "./Button";

function BillingForm() {
  const fields = [
    { component: "input", label: "Company Name", placeholder: "abhigyan" },
    {
      component: "input",
      label: "Email",
      placeholder: "abhigyan.pandey@getreelax.com",
    },
    {
      component: "input",
      label: "GST Number (Optional)",
      placeholder: "GST Number",
    },
    {
      component: "input",
      label: "PAN Number (Optional)",
      placeholder: "PAN Number",
    },
    {
      component: "input",
      label: "Premise/House no.",
      placeholder: "Premise/House no.",
    },
    { component: "input", label: "Street", placeholder: "Street" },
    { component: "select", label: "State", placeholder: "Select state" },
    { component: "select", label: "City", placeholder: "Select city" },
    { component: "input", label: "Country", placeholder: "India" },
    { component: "input", label: "Pin Code", placeholder: "Pincode" },
  ];

  return (
    <Card>
      <h2 className="mb-6 text-[#111827] font-semibold sm:text-[18px] md:text-[25px] lg:text-[26px]">
        Review your details
      </h2>

      <p className="mb-6 text-[#505050]">Billing Information</p>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {fields.map((field, index) =>
          field.component === "input" ? (
            <InputField
              key={index}
              label={field.label}
              placeholder={field.placeholder}
            />
          ) : (
            <SelectField
              key={index}
              label={field.label}
              placeholder={field.placeholder}
            />
          ),
        )}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-end">
        <Button text="Cancel" />

        <Button text="Save Details" className="bg-blue-600 text-white" />
      </div>
    </Card>
  );
}

export default BillingForm;
