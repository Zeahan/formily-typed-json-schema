import path from 'node:path';

function convertToKebabCase(s: string): string {
  s = s.charAt(0).toLowerCase() + s.slice(1);
  s = s.replace(/([A-Z])/g, '-$1').toLowerCase();
  return s;
}

const components: { name: string, url?: string, nameInFormilySchema?: string }[] = [
  {
    name: 'ArrayBase'
  },
  {
    name: 'ArrayBaseItem',
    nameInFormilySchema: 'ArrayBase.Item',
  },
  {
    name: 'ArrayCards'
  },
  {
    name: 'ArrayCollapse'
  },
  {
    name: 'ArrayCollapseCollapsePanel'
  },
  {
    name: 'ArrayCollapseCollapsePanel',
    nameInFormilySchema: 'ArrayCollapse.CollapsePanel'
  },
  {
    name: 'ArrayItems'
  },
  {
    name: 'ArrayItemsItem',
    nameInFormilySchema: 'ArrayItems.Item'
  },
  {
    name: 'ArrayTable'
  },
  {
    name: 'ArrayTableColumn',
    nameInFormilySchema: 'ArrayTable.Column'
  },
  {
    name: 'ArrayTabs'
  },
  {
    name: 'Cascader',
  },
  {
    name: 'Checkbox',
  },
  {
    name: 'CheckboxGroup',
    nameInFormilySchema: 'Checkbox.Group',
  },
  {
    name: 'DatePicker',
  },
  {
    name: 'DatePickerRangePicker',
    nameInFormilySchema: 'DatePicker.RangePicker',
  },
  {
    name: 'Editable',
  },
  {
    name: 'EditablePopover',
    nameInFormilySchema: 'Editable.Popover',
  },
  {
    name: 'FormButtonGroup'
  },
  {
    name: 'FormButtonGroupSticky',
    nameInFormilySchema: 'FormButtonGroup.Sticky',
  },
  {
    name: 'FormButtonGroupFormItem',
    nameInFormilySchema: 'FormButtonGroup.FormItem',
  },
  {
    name: 'FormCollapse',
  },
  {
    name: 'FormCollapseCollapsePanel',
    nameInFormilySchema: 'FormCollapse.CollapsePanel',
  },
  {
    name: 'FormGrid',
  },
  {
    name: 'FormGridGridColumn',
    nameInFormilySchema: 'FormGrid.GridColumn',
  },
  {
    name: 'FormItem',
    nameInFormilySchema: 'FormItem',
  },
  {
    name: 'FormItemBaseItem',
    nameInFormilySchema: 'FormItem.BaseItem',
  },
  {
    name: 'FormLayout',
  },
  {
    name: 'FormStep',
  },
  {
    name: 'FormStepStepPane',
    nameInFormilySchema: 'FormStep.StepPane',
  },
  {
    name: 'Input',
  },
  {
    name: 'InputTextArea',
    nameInFormilySchema: 'Input.TextArea',
  },
  {
    name: 'NumberPicker',
  },
  {
    name: 'Radio',
  },
  {
    name: 'RadioGroup',
    nameInFormilySchema: 'Radio.Group'
  },
  {
    name: 'Select',
  },
  {
    name: 'SelectTable',
  },
  {
    name: 'SelectTableColumn',
    nameInFormilySchema: 'SelectTable.Column',
  },
  {
    name: 'Space'
  },
  {
    name: 'Switch'
  },
  {
    name: 'TimePicker'
  },
  {
    name: 'TimePickerRangePicker',
    nameInFormilySchema: 'TimePicker.RangePicker',
  },
  {
    name: 'TreeSelect',
  },
  {
    name: 'Upload'
  },
  {
    name: 'UploadDragger',
    nameInFormilySchema: 'Upload.Dragger',
  },
  {
    name: 'Input',
    nameInFormilySchema: 'PreviewText.Input'
  },
  {
    name: 'Select',
    nameInFormilySchema: 'PreviewText.Select'
  },
  {
    name: 'TreeSelect',
    nameInFormilySchema: 'PreviewText.TreeSelect'
  },
  {
    name: 'Cascader',
    nameInFormilySchema: 'PreviewText.Cascader'
  },
  {
    name: 'DatePicker',
    nameInFormilySchema: 'PreviewText.DatePicker'
  },
  {
    name: 'DatePickerRangePicker',
    nameInFormilySchema: 'PreviewText.DateRangePicker'
  },
  {
    name: 'TimePicker',
    nameInFormilySchema: 'PreviewText.TimePicker'
  },
  {
    name: 'TimePickerRangePicker',
    nameInFormilySchema: 'PreviewText.TimeRangePicker'
  },
  {
    name: 'NumberPicker',
    nameInFormilySchema: 'PreviewText.NumberPicker'
  }
]

export default components.map(({ name, url, nameInFormilySchema }) => {
  const kebabName = convertToKebabCase(name);
  return {
    name,
    url,
    kebabName,
    nameInFormilySchema: nameInFormilySchema || name,
    path: require.resolve(`./${kebabName}.d.ts`),
    schemaTypePath: path.resolve(`src/schema-types/components/${kebabName}.schema.d.ts`),
    jsonSchemaPath: path.resolve(`lib/components/${kebabName}.json`),
  }
})
