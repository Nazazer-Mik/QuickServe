import { Loader } from "../retroui/Loader";

const LoaderBlock = () => (
  <div className="absolute inset-0 flex items-center justify-center z-5 backdrop-grayscale-80 backdrop-brightness-50">
    <Loader />
  </div>
);

export default LoaderBlock;
