"use client";
import Link from "next/link";
import Image from "next/image";
import { ContactProps } from "@assets/props/PropsConfig";
import { LocalFindById } from "@components/items/Handle";
import { navLinks } from "@constain/Nav";
import { RevalidateTags } from "@app/action";
interface FooterProps {
  Config: Array<any>;
}
export default function Footer({ Config }: FooterProps) {
  const ContactData: ContactProps = LocalFindById(Config, "contact");

  return (
    <footer className="bg-white text-gray-700 pt-16 pb-8 border-t border-gray-100 font-sans">
      <div className="d:container mx-auto px-4">
        {/* Logo Center */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold uppercase tracking-wider text-slate-800">
            Caty Homestay
          </h2>
          <p className="text-xs text-gray-500 mt-1 italic">
            Chúng Tôi Khác Biệt!
          </p>
        </div>

        {/* Main Footer Grid - 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Địa chỉ */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-6 text-slate-900">
              ĐỊA CHỈ Caty Homestay
            </h3>
            <div className="space-y-2 text-sm">
              <p className="font-bold text-slate-800">Caty Homestay</p>
              <p className="leading-relaxed">{ContactData?.CompanyAddress}</p>
            </div>
          </div>

          {/* Column 2: Liên hệ */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-6 text-slate-900">
              LIÊN HỆ ĐẶT PHÒNG
            </h3>
            <div className="space-y-3 text-sm">
              <p>
                Hotline:{" "}
                <span className="font-medium text-slate-800">
                  {ContactData?.Hotline} - {ContactData?.PhoneNumber}
                </span>
              </p>

              <p>Mail: {ContactData?.Email}</p>
            </div>
          </div>

          {/* Column 3: Báo chí */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-6 text-slate-900">
              BÁO CHÍ
            </h3>
            {/* Logo VNExpress giả lập */}
            <div className="w-32 opacity-80 hover:opacity-100 transition-opacity">
              <Image
                src="https://images.dmca.com/Badges/dmca_protected_14_120.png?ID=61d7d2a0-905d-4312-9aa2-57a6829a8cb8"
                alt="VNExpress"
                width={120}
                height={30}
                className="object-contain"
              />
            </div>
          </div>

          {/* Column 4: DMCA Badge */}
          <div>
            {/* Badge DMCA giả lập */}
            <div className="flex flex-col items-start">
              <span className="text-xs text-gray-500 mb-2">
                Chính Sách Bảo Vệ Nội Dung
              </span>
              <div className="border border-slate-800 bg-black text-white px-2 py-1 text-[10px] font-bold tracking-tighter cursor-pointer hover:bg-slate-800">
                PROTECTED BY <br />
                <span className="text-lg">DMCA</span> <br />
                WWW.DMCA.COM
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 my-8"></div>

        {/* Bottom Bar: Copyright & Links */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div
            className="mb-4 md:mb-0 cursor-pointer"
            onClick={() => RevalidateTags()}
          >
            © Copyright Caty Homestay
          </div>

          <div className="flex space-x-6">
            {navLinks.map((item, idx) => (
              <Link
                key={idx}
                href={item?.href}
                className="hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
