import { useRive } from '@rive-app/react-canvas';







/**
 * Boilerplate component for Rive interactive vector assets.
 * Easily drop in your .riv files and trigger state machines.
 */
export function RiveBoilerplate({
  src,
  stateMachineName,
  className = "w-full h-full"
}) {
  const { RiveComponent } = useRive({
    src,
    stateMachines: stateMachineName,
    autoplay: true
  });

  return (
    <div className={className}>
      <RiveComponent />
    </div>);

}