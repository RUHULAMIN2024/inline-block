import { __ } from "@wordpress/i18n";
import { PanelBody, SelectControl, ToggleControl } from "@wordpress/components";
import { updateData } from "../../../../../../bpl-tools/utils/functions";
import { purposeTypeOptions } from "../../../../utils/options";

const General = ({ attributes, setAttributes }) => {
  const { purposeType } = attributes;

  return (
    <PanelBody
      className="bPlPanelBody"
      title={__("Purpose", "grand-child")}
      initialOpen={false}
    >
      <SelectControl
        label={__("Purpose", "grand-child")}
        labelPosition="left"
        value={purposeType}
        options={purposeTypeOptions}
        onChange={(v) =>
          setAttributes({ purposeType: updateData(purposeType, v) })
        }
      />
      <ToggleControl
        label="Open links in new tab"
        checked={attributes.openInNewTab}
        onChange={(value) => setAttributes({ openInNewTab: value })}
      />
    </PanelBody>
  );
};

export default General;
