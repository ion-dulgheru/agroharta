'use client';

import { AuthHero } from "@/components/auth-hero";
import SignUpForm from "../signUpform";


export default function LoginPage() {
  return (
                            <div className="flex min-h-svh">
                                  {/* Left hero panel — desktop only */}
                                  <div className="hidden lg:flex lg:w-[50%] xl:w-[55%]">
                                    <AuthHero />
                                  </div>
                            
                                  {/* Right form panel */}
                                  <div className="flex w-full flex-1 items-center justify-center bg-card lg:w-[45%] xl:w-[35%]">
                                    <SignUpForm/>
                                  </div>
                                </div>
                        
    );
}