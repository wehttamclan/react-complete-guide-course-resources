import Button from "./Button.js";

type LandingPageProps = {
  image: string;
  onClickAdd: () => void;
}

export default function LandingPage({ image, onClickAdd }: LandingPageProps) {
  return (
    <div className="mt-24 text-center w-2/3">
      <img className="w-16 h-16 object-contain mx-auto" src={image} alt="No projects image" />
      <h2 className="text-xl font-bold text-stone-200">No projects selected</h2>
      <p className="text-stone-400 mb-4">Select a project or create a new one</p>
      <p className="mt-8">
        <Button onClick={onClickAdd}>Create new project</Button>
      </p>
    </div>
  )
}