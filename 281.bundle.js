"use strict";

(self.webpackChunkultimate_web_scraper =
  self.webpackChunkultimate_web_scraper || []).push([
  [281],
  {
    281: (module, exports, webpack) => {
      webpack.d(exports, { sampleDataInitializer: () => sampleDataInitializer });
      const databaseModule = webpack(750);
      const SAMPLE_VERSION = "adam-map-google-maps-v1";

      const columns = [
        {
          id: "place_name",
          name: "Tên địa điểm",
          originalId: "place_name",
          type: "text",
        },
        {
          id: "category",
          name: "Danh mục",
          originalId: "category",
          type: "text",
        },
        {
          id: "address",
          name: "Địa chỉ",
          originalId: "address",
          type: "text",
        },
        {
          id: "phone",
          name: "Điện thoại",
          originalId: "phone",
          type: "text",
        },
        {
          id: "rating",
          name: "Đánh giá",
          originalId: "rating",
          type: "text",
        },
        {
          id: "reviews_count",
          name: "Lượt đánh giá",
          originalId: "reviews_count",
          type: "text",
        },
        {
          id: "open_status",
          name: "Trạng thái",
          originalId: "open_status",
          type: "text",
        },
        {
          id: "website",
          name: "Website",
          originalId: "website",
          type: "link",
        },
        {
          id: "google_maps_url",
          name: "Google Maps",
          originalId: "google_maps_url",
          type: "link",
        },
        {
          id: "captured_at",
          name: "Ngày thu thập",
          originalId: "captured_at",
          type: "text",
        },
      ];

      const mapSearchUrl = (query) =>
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

      const rows = [
        {
          place_name: "Ngọ Minh Tailor Hanoi",
          category: "Nhà may",
          address: "Phố Hàng Bông, Hoàn Kiếm, Hà Nội",
          phone: "—",
          rating: "—",
          reviews_count: "—",
          open_status: "Đang mở • đóng cửa lúc 21:00",
          website: "",
          google_maps_url: mapSearchUrl("Ngọ Minh Tailor Hanoi"),
          captured_at: "2026-07-29",
        },
        {
          place_name: "Ngõ 26 Phố Tô Hiệu",
          category: "Địa điểm",
          address: "Phố Tô Hiệu, Nghĩa Đô, Cầu Giấy, Hà Nội",
          phone: "—",
          rating: "—",
          reviews_count: "—",
          open_status: "Không có thông tin",
          website: "",
          google_maps_url: mapSearchUrl("Ngõ 26 Phố Tô Hiệu Hà Nội"),
          captured_at: "2026-07-29",
        },
        {
          place_name: "Cho thuê váy, Áo dài - CHARMY",
          category: "Cửa hàng trang phục",
          address: "Ngõ 26 Phố Tô Hiệu, Nghĩa Tân, Cầu Giấy, Hà Nội",
          phone: "—",
          rating: "—",
          reviews_count: "—",
          open_status: "Đang mở • đóng cửa lúc 23:00",
          website: "",
          google_maps_url: mapSearchUrl("Cho thuê váy Áo dài CHARMY Hà Nội"),
          captured_at: "2026-07-29",
        },
        {
          place_name: "Ngách Đỗ Ngô 10 Nguyễn Văn Huyên",
          category: "Địa điểm",
          address: "Cầu Giấy, Hà Nội",
          phone: "—",
          rating: "—",
          reviews_count: "—",
          open_status: "Không có thông tin",
          website: "",
          google_maps_url: mapSearchUrl(
            "Ngách Đỗ Ngô 10 Nguyễn Văn Huyên Hà Nội",
          ),
          captured_at: "2026-07-29",
        },
        {
          place_name: "Bệnh viện Bạch Mai",
          category: "Bệnh viện",
          address: "Đường Giải Phóng, Đống Đa, Hà Nội",
          phone: "—",
          rating: "—",
          reviews_count: "—",
          open_status: "Mở cửa 24 giờ",
          website: "",
          google_maps_url: mapSearchUrl("Bệnh viện Bạch Mai Hà Nội"),
          captured_at: "2026-07-29",
        },
        {
          place_name: "Bệnh viện Nhi Trung ương",
          category: "Bệnh viện nhi",
          address: "Đường La Thành, Đống Đa, Hà Nội",
          phone: "—",
          rating: "—",
          reviews_count: "—",
          open_status: "Mở cửa 24 giờ",
          website: "",
          google_maps_url: mapSearchUrl("Bệnh viện Nhi Trung ương Hà Nội"),
          captured_at: "2026-07-29",
        },
        {
          place_name: "Sân vận động Quốc gia Mỹ Đình",
          category: "Sân vận động",
          address: "Mỹ Đình, Nam Từ Liêm, Hà Nội",
          phone: "—",
          rating: "—",
          reviews_count: "—",
          open_status: "Không có thông tin",
          website: "",
          google_maps_url: mapSearchUrl(
            "Sân vận động Quốc gia Mỹ Đình Hà Nội",
          ),
          captured_at: "2026-07-29",
        },
        {
          place_name: "Chùa Trấn Quốc",
          category: "Chùa",
          address: "Đường Thanh Niên, Tây Hồ, Hà Nội",
          phone: "—",
          rating: "—",
          reviews_count: "—",
          open_status: "Có giờ mở cửa",
          website: "",
          google_maps_url: mapSearchUrl("Chùa Trấn Quốc Hà Nội"),
          captured_at: "2026-07-29",
        },
      ];

      const sampleDataInitializer = new (class {
        constructor() {
          this.sampleDataLoaded = false;
        }

        async getSampleTables() {
          try {
            return (await databaseModule.db.getAllTableData()).filter(
              (table) => table.metadata?.isSampleData === true,
            );
          } catch {
            return [];
          }
        }

        async hasCurrentSampleData() {
          const sampleTables = await this.getSampleTables();
          return sampleTables.some(
            (table) => table.metadata?.sampleVersion === SAMPLE_VERSION,
          );
        }

        async initializeSampleData() {
          if (await this.hasCurrentSampleData()) return;
          await this.removeSampleData();

          const automationId = await databaseModule.db.createAutomation({
            type: "sample",
            status: "completed",
            config: {
              url: "https://www.google.com/maps",
              extractionType: "google_maps",
              description:
                "Dữ liệu Google Maps được Adam Map lưu cục bộ để minh hoạ.",
            },
            metadata: {
              title: "Dữ liệu mẫu Google Maps • Hà Nội",
              url: "https://www.google.com/maps",
              description:
                "Bộ địa điểm được chụp từ phiên Google Maps minh hoạ và lưu trong ứng dụng.",
              isSampleData: true,
              sampleVersion: SAMPLE_VERSION,
              totalItemsExtracted: rows.length,
            },
          });

          const tableDataId = await databaseModule.db.createTableData({
            name: "Dữ liệu mẫu Google Maps • Hà Nội",
            columns,
            metadata: {
              description:
                "Dữ liệu địa điểm Google Maps được Adam Map lưu cục bộ.",
              source: "Google Maps • Hà Nội",
              extractionType: "google_maps",
              isSampleData: true,
              sampleVersion: SAMPLE_VERSION,
              totalColumns: columns.length,
            },
            automationId,
          });

          for (let index = 0; index < rows.length; index += 1) {
            await databaseModule.db.storeTableRow({
              tableDataId,
              data: rows[index],
              metadata: {
                extractedAt: Date.now() - 1000 * (rows.length - index),
                itemId: `adam_map_sample_place_${index + 1}`,
                isSampleData: true,
                sampleVersion: SAMPLE_VERSION,
              },
              dataHash: `adam_map_sample_place_hash_${index + 1}`,
            });
          }
          this.sampleDataLoaded = true;
        }

        async removeSampleData() {
          const automations = await databaseModule.db.getAllAutomations({
            type: "sample",
          });
          for (const automation of automations) {
            await databaseModule.db.deleteAutomation(automation.id);
          }
          const sampleTables = await this.getSampleTables();
          for (const table of sampleTables) {
            await databaseModule.db.deleteTableData(table.id);
          }
          this.sampleDataLoaded = false;
        }

        async reinitializeSampleData() {
          await this.removeSampleData();
          await this.initializeSampleData();
        }
      })();
    },
  },
]);
