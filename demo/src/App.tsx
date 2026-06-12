import React, { useState } from 'react';
import { AutoForm, IFormDefinition } from 'react-auto-form';

const fieldId = 'test01Select';

const definition = {
  [fieldId]: {
    defaultValue: '30000',
    description: 'Length of time to wait around',
    displayName: 'Wait Time',
    type: 'duration',
  },
};

export default function App() {
  const [submitted, setSubmitted] = useState<Record<string, any> | null>(null);

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: '0 16px' }}>
      <h2>FormSelectComponent: multiple – array input</h2>
      <AutoForm
        definition={definition}
        initialValue={{}}
        i18nRequiredProperty="required"
        onSave={(values) => setSubmitted(values)}
      >
        {({ fields, handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            {fields}
            <button type="submit" style={{ marginTop: 16 }}>
              Submit
            </button>
          </form>
        )}
      </AutoForm>

      {submitted && (
        <pre style={{ marginTop: 24, background: '#f5f5f5', padding: 12 }}>
          {JSON.stringify(submitted, null, 2)}
        </pre>
      )}
    </div>
  );
}
