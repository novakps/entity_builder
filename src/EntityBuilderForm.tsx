import React, { useState } from 'react';
import Form from '@rjsf/core';
import validator from '@rjsf/validator-ajv8';
import { RJSFSchema, UiSchema, WidgetProps, FieldProps } from '@rjsf/utils';
import { IChangeEvent } from '@rjsf/core';

// Type definitions
interface ChildEntity {
  function_type: string;
  entity_type: string;
  entity_id: string;
  count: string;
}

interface FormData {
  entity_type: string;
  name: string;
  child_entities: ChildEntity[];
}

// Custom widget for the "Get from Selection" button
const EntityIdButtonWidget: React.FC<WidgetProps> = (props) => {
  const { id, value, onChange, disabled, readonly } = props;

  const handleGetFromSelection = () => {
    // Simulate getting entity from selection
    // In a real application, this would open a modal or trigger a selection dialog
    const selectedEntity = prompt('Enter Entity ID:');
    if (selectedEntity) {
      onChange(selectedEntity);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <input
        type="text"
        id={id}
        className="form-control"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        readOnly={readonly}
        style={{ flex: 1 }}
      />
      <button
        type="button"
        className="btn btn-primary"
        onClick={handleGetFromSelection}
        disabled={disabled || readonly}
        style={{
          padding: '6px 12px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          whiteSpace: 'nowrap'
        }}
      >
        Get from Selection
      </button>
    </div>
  );
};

// Simplified table rendering component
const ChildEntitiesFieldTemplate: React.FC<FieldProps> = (props) => {
  const { formData, onChange, idSchema, schema } = props;

  return (
    <div>
      <label style={{ fontWeight: 'bold', marginBottom: '10px', display: 'block' }}>
        {schema.title}
      </label>
      <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
        <thead>
          <tr style={{ backgroundColor: '#f5f5f5' }}>
            <th style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}>
              Function Type
            </th>
            <th style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}>
              Entity Type
            </th>
            <th style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}>
              Entity ID
            </th>
            <th style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}>
              Count
            </th>
          </tr>
        </thead>
        <tbody>
          {formData && formData.map((item: ChildEntity, index: number) => {
            const itemIdPrefix = `${idSchema.$id}_${index}`;
            return (
              <tr key={index}>
                <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                  <input
                    type="text"
                    value={item.function_type || ''}
                    disabled
                    style={{
                      width: '100%',
                      padding: '6px',
                      backgroundColor: '#f5f5f5',
                      border: 'none'
                    }}
                  />
                </td>
                <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                  <input
                    type="text"
                    value={item.entity_type || ''}
                    disabled
                    style={{
                      width: '100%',
                      padding: '6px',
                      backgroundColor: '#f5f5f5',
                      border: 'none'
                    }}
                  />
                </td>
                <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                  <EntityIdButtonWidget
                    id={`${itemIdPrefix}_entity_id`}
                    value={item.entity_id || ''}
                    onChange={(value: string) => {
                      const newFormData = [...formData];
                      newFormData[index] = { ...newFormData[index], entity_id: value };
                      onChange(newFormData);
                    }}
                    schema={{}}
                    label=""
                    options={{}}
                    required={false}
                    disabled={false}
                    readonly={false}
                    autofocus={false}
                    placeholder=""
                    formContext={{}}
                    registry={{} as any}
                    uiSchema={{}}
                    rawErrors={[]}
                    name=""
                  />
                </td>
                <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                  <input
                    type="text"
                    id={`${itemIdPrefix}_count`}
                    value={item.count || ''}
                    onChange={(e) => {
                      const newFormData = [...formData];
                      newFormData[index] = { ...newFormData[index], count: e.target.value };
                      onChange(newFormData);
                    }}
                    required
                    style={{
                      width: '100%',
                      padding: '6px',
                      border: '1px solid #ccc',
                      borderRadius: '4px'
                    }}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const EntityBuilderForm: React.FC = () => {
  // JSON Schema definition
  const schema: RJSFSchema = {
    title: 'Entity Builder Form',
    type: 'object',
    required: ['entity_type', 'name', 'child_entities'],
    properties: {
      entity_type: {
        type: 'string',
        title: 'Entity Type',
        enum: ['ADC', 'Antibody', 'Small Molecule', 'Protein'],
        default: 'ADC'
      },
      name: {
        type: 'string',
        title: 'Name',
        minLength: 1
      },
      child_entities: {
        type: 'array',
        title: 'Child Entities',
        minItems: 2,
        maxItems: 2,
        items: {
          type: 'object',
          required: ['function_type', 'entity_type', 'count'],
          properties: {
            function_type: {
              type: 'string',
              title: 'Function Type',
              readOnly: true
            },
            entity_type: {
              type: 'string',
              title: 'Entity Type',
              readOnly: true
            },
            entity_id: {
              type: 'string',
              title: 'Entity ID'
            },
            count: {
              type: 'string',
              title: 'Count',
              minLength: 1
            }
          }
        },
        default: [
          {
            function_type: 'MonoclonalAb',
            entity_type: 'Antibody',
            entity_id: '',
            count: ''
          },
          {
            function_type: 'Linker-Payload',
            entity_type: 'Small Molecule',
            entity_id: '',
            count: ''
          }
        ]
      }
    }
  };

  // UI Schema definition
  const uiSchema: UiSchema = {
    entity_type: {
      'ui:widget': 'select',
      'ui:placeholder': 'Select Entity Type'
    },
    name: {
      'ui:placeholder': 'Enter entity name'
    },
    child_entities: {
      'ui:field': ChildEntitiesFieldTemplate,
      'ui:options': {
        orderable: false,
        addable: false,
        removable: false
      },
      items: {
        function_type: {
          'ui:disabled': true,
          'ui:readonly': true
        },
        entity_type: {
          'ui:disabled': true,
          'ui:readonly': true
        },
        entity_id: {
          'ui:widget': EntityIdButtonWidget
        },
        count: {
          'ui:placeholder': 'Enter count'
        }
      }
    }
  };

  // Custom widgets mapping
  const widgets = {
    EntityIdButtonWidget: EntityIdButtonWidget
  };

  // Form state
  const [formData, setFormData] = useState<FormData>({
    entity_type: 'ADC',
    name: '',
    child_entities: [
      {
        function_type: 'MonoclonalAb',
        entity_type: 'Antibody',
        entity_id: '',
        count: ''
      },
      {
        function_type: 'Linker-Payload',
        entity_type: 'Small Molecule',
        entity_id: '',
        count: ''
      }
    ]
  });

  // Submit handler
  const onSubmit = (data: IChangeEvent<FormData>) => {
    console.log('Form submitted with data:', data.formData);
    console.log('-----------------------------------');
    console.log('Entity Type:', data.formData.entity_type);
    console.log('Name:', data.formData.name);
    console.log('Child Entities:');
    data.formData.child_entities.forEach((entity, index) => {
      console.log(`  Row ${index + 1}:`, entity);
    });

    // You can also show an alert or handle the data as needed
    alert('Form submitted successfully! Check console for details.');
  };

  // Error handler
  const onError = (errors: any) => {
    console.error('Form validation errors:', errors);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px' }}>
      <style>
        {`
          .form-group {
            margin-bottom: 20px;
          }

          label {
            font-weight: 600;
            margin-bottom: 8px;
            display: block;
            color: #333;
          }

          input[type="text"],
          select {
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #ccc;
            border-radius: 4px;
            font-size: 14px;
          }

          input[type="text"]:focus,
          select:focus {
            outline: none;
            border-color: #007bff;
            box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.1);
          }

          button[type="submit"] {
            background-color: #28a745;
            color: white;
            padding: 10px 24px;
            border: none;
            border-radius: 4px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            margin-top: 20px;
          }

          button[type="submit"]:hover {
            background-color: #218838;
          }

          .field-error {
            color: #dc3545;
            font-size: 12px;
            margin-top: 4px;
          }
        `}
      </style>

      <Form
        schema={schema}
        uiSchema={uiSchema}
        formData={formData}
        validator={validator}
        widgets={widgets}
        onChange={(e) => setFormData(e.formData)}
        onSubmit={onSubmit}
        onError={onError}
      />
    </div>
  );
};

export default EntityBuilderForm;
