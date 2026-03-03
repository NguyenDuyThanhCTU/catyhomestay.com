import { NextResponse, NextRequest } from "next/server";
import Papa from "papaparse";
import { eachDayOfInterval, isValid } from "date-fns";

// ⚠️ ĐẢM BẢO LINK NÀY LÀ LINK CSV (Kết thúc bằng .csv hoặc output=csv)
const GOOGLE_SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRWbJXzaZDgvvj76jEEsiMLSQvvBe-jx80xF2hCtli2wGf3g4sQfHLK6pFdpqkFVeiBwa8i_ud51aZK/pub?gid=0&single=true&output=csv";
export async function GET(request: NextRequest) {
  // Tắt Cache của Next.js để dữ liệu luôn mới nhất
  const { searchParams } = new URL(request.url);
  const targetRoom = searchParams.get("roomName");

  try {
    const response = await fetch(GOOGLE_SHEET_CSV_URL, {
      cache: "no-store", // QUAN TRỌNG: Không cache để update ngay lập tức
    });
    const csvText = await response.text();

    const parsed = Papa.parse(csvText, { header: true });
    const blockedDates: string[] = [];

    // Hàm chuẩn hóa chuỗi: Chuyển về chữ thường, xóa khoảng trắng 2 đầu
    const normalize = (str: string) => (str ? str.toLowerCase().trim() : "");

    const targetRoomNorm = normalize(targetRoom || "");

    parsed.data.forEach((row: any) => {
      // Lấy tên phòng từ Sheet và chuẩn hóa
      const sheetRoomNorm = normalize(row.RoomName);

      // LOGIC SO SÁNH:
      // 1. Nếu không truyền roomName trên URL (BookingForm cũ) -> Lấy HẾT
      // 2. Nếu có truyền roomName (BookingModal) -> Chỉ lấy dòng có tên phòng khớp
      if (!targetRoomNorm || sheetRoomNorm === targetRoomNorm) {
        if (row.CheckIn && row.CheckOut) {
          try {
            const start = new Date(row.CheckIn);
            const end = new Date(row.CheckOut);

            if (isValid(start) && isValid(end)) {
              const days = eachDayOfInterval({ start, end });
              days.forEach((day) => blockedDates.push(day.toISOString()));
            }
          } catch (e) {
            console.error("Lỗi ngày dòng:", row);
          }
        }
      }
    });

    return NextResponse.json({ blockedDates });
  } catch (error) {
    return NextResponse.json({ blockedDates: [] }, { status: 500 });
  }
}
