import { BeatLoader } from "react-spinners";

const Spinner = () => {
  return (
    <BeatLoader
      color="#00c0da"
      size={20}
      cssOverride={{ margin: "48px", textAlign: "center" }}
    />
  );
};

export default Spinner;
