import type { ComponentType } from 'react';
//importHere
	import CircleImageCtAs from './CircleImageCtAs/CircleImageCtAs';
  import ImageCarousel from './ImageCarousel/ImageCarousel';
  import BasicHero from './BasicHero/BasicHero';
  import SubscriptionForm from './SubscriptionForm/SubscriptionForm';
  import RichTextComp from './RichTextComp/RichTextComp';
  import ContactForm from './ContactForm/ContactForm';
  import FullPageHero from './FullPageHero/FullPageHero';
import Footer from "./Footer/Footer";

const hardcodedComponents = {
  //hardCodedHere
	subscriptionForm: SubscriptionForm,
  contactForm: ContactForm,
};

function HardcodedComponent({ block_title, ...props }: { block_title: string, [key: string]: any }) {
  const cleanBlockTitle = block_title ? block_title.replace(/[^a-zA-Z0-9]/g, '') : '';
  const Component = hardcodedComponents[cleanBlockTitle as keyof typeof hardcodedComponents];
  if (!Component) {
    return <div>Component not found</div>;
  }
  return <Component {...props} />
}

const componentMap: { [key: string]: ComponentType<any> } = {
  //associateHere
	circleImageCtAs: CircleImageCtAs,
	imageCarousel: ImageCarousel,
	basicHero: BasicHero,
	subscriptionForm: SubscriptionForm,
	richTextComp: RichTextComp,
	fullPageHero: FullPageHero,
  footer: Footer,
  hardcodedBlocks: HardcodedComponent, // Add HardcodedComponent to the componentMap
};

export default function ComponentLoader({ components }: { components: any }) {

  if (!components) {
    return null;
  }

  return (
    <>
      {components.map((component: any, index: number) => {
        const Component = componentMap[component._type];
        if (!Component) {
          return <div key={index}>Component not found</div>;
        }
        const componentContent = components.find(
          (d: any) => d._type === component._type && d._id === component._id
        ); // Match data with component by type

        // Check if the component is a hardcoded component
        if (component._type === "hardcodedBlocks") {
          return (
            <HardcodedComponent
              key={index}
              block_title={component.block_title}
              {...component}
            />
          );
        }

        return (
          <Component
            key={component._id || `${component._type}-${index}`}
            {...component}
            content={componentContent}
          />
        );
      })}
    </>
  );
}