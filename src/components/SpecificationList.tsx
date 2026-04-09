type Props = {
  specs: Record<string, string>
}
const SpecificationList = ({specs = {}}: Props) => {
  // set the specs to an emtpy object. ensures we always get an object to work with. even if specs is null
  const safeSpecs = specs ?? {};
  return (
    <div>
      <ul>
        {Object.entries(safeSpecs).map(([key, value]) => (
          <li key={key}>
            {key}: {value}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SpecificationList;