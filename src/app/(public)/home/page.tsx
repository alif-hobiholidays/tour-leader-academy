import HeroBlock from '@/components/blocks/home/hero/Hero'
import AspirationalBlock from '@/components/blocks/home/aspirational/Aspirational'
import GalleryBlock from '@/components/blocks/home/gallery/Gallery'
import BenefitBlock from '@/components/blocks/home/benefit/Benefit'
import SocialProofBlock from '@/components/blocks/home/social-proof/SocialProof'
import EnrollmentBlock from '@/components/blocks/home/enrollment/Enrollment'
import RegistrationBlock from '@/components/blocks/home/registration/Registration'
import FAQBlock from '@/components/blocks/home/faq/FAQ'
import ClosingBlock from '@/components/blocks/home/closing/Closing'
export default function HomePage() {
  return (
    <>
    <HeroBlock />
    <AspirationalBlock />
    <GalleryBlock />
    <BenefitBlock />
    <SocialProofBlock />
    <EnrollmentBlock />
    <RegistrationBlock />
    <FAQBlock />
    <ClosingBlock />
    </>
  );
}