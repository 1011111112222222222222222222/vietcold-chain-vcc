--
-- PostgreSQL database dump
--

\restrict sR98qElxN1qa1BfEuGYgSn7pSen2LRF2DzzBhsjHnRzeqLunHQ01ElgyZXqa9MB

-- Dumped from database version 18.3
-- Dumped by pg_dump version 18.3

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: admin_accounts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.admin_accounts (
    id text NOT NULL,
    "emailIndex" text NOT NULL,
    "emailEnc" text NOT NULL,
    "nameEnc" text NOT NULL,
    "passwordHash" text NOT NULL,
    role text DEFAULT 'ADMIN'::text NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    "failedAttempts" integer DEFAULT 0 NOT NULL,
    "lockedUntil" timestamp(3) without time zone,
    "lastLoginAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.admin_accounts OWNER TO postgres;

--
-- Name: contact_messages; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.contact_messages (
    id text NOT NULL,
    name text NOT NULL,
    email text NOT NULL,
    phone text,
    company text,
    subject text,
    message text NOT NULL,
    status text DEFAULT 'unread'::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.contact_messages OWNER TO postgres;

--
-- Name: order_items; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.order_items (
    id text NOT NULL,
    "orderId" text NOT NULL,
    "productId" text,
    "productTitleVi" text NOT NULL,
    "productTitleEn" text NOT NULL,
    "optionLabel" text,
    packaging text,
    unit text,
    quantity integer DEFAULT 1 NOT NULL,
    price double precision DEFAULT 0 NOT NULL,
    "customNotes" text
);


ALTER TABLE public.order_items OWNER TO postgres;

--
-- Name: orders; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.orders (
    id text NOT NULL,
    "orderNumber" text NOT NULL,
    "orderType" text DEFAULT 'B2B_RFQ'::text NOT NULL,
    status text DEFAULT 'pending'::text NOT NULL,
    "customerName" text NOT NULL,
    "customerEmail" text NOT NULL,
    "customerPhone" text NOT NULL,
    "customerCompany" text,
    "customerTaxId" text,
    "customerCountry" text DEFAULT 'Vietnam'::text,
    address text,
    incoterms text,
    notes text,
    "salesNotes" text,
    subtotal double precision DEFAULT 0 NOT NULL,
    "shippingFee" double precision DEFAULT 0 NOT NULL,
    discount double precision DEFAULT 0 NOT NULL,
    total double precision DEFAULT 0 NOT NULL,
    "paymentMethod" text,
    "paymentStatus" text DEFAULT 'unpaid'::text NOT NULL,
    "userId" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.orders OWNER TO postgres;

--
-- Name: products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.products (
    id text NOT NULL,
    slug text NOT NULL,
    category text NOT NULL,
    "titleVi" text NOT NULL,
    "titleEn" text NOT NULL,
    "subtitleVi" text,
    "subtitleEn" text,
    "badgeVi" text,
    "badgeEn" text,
    "shortDescVi" text NOT NULL,
    "shortDescEn" text NOT NULL,
    "fullDescVi" text,
    "fullDescEn" text,
    images text[],
    specs jsonb,
    moq text,
    "shelfLife" text,
    temperature text,
    packaging text,
    "isRetail" boolean DEFAULT false NOT NULL,
    "retailPrice" double precision,
    "retailOriginalPrice" double precision,
    "retailStock" integer DEFAULT 100,
    "retailWeight" text,
    "isActive" boolean DEFAULT true NOT NULL,
    "isFeatured" boolean DEFAULT false NOT NULL,
    "sortOrder" integer DEFAULT 0 NOT NULL,
    data jsonb,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.products OWNER TO postgres;

--
-- Name: site_settings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.site_settings (
    id text DEFAULT 'global_cms'::text NOT NULL,
    content jsonb NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.site_settings OWNER TO postgres;

--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id text NOT NULL,
    email text NOT NULL,
    "passwordHash" text NOT NULL,
    name text NOT NULL,
    company text,
    "taxId" text,
    phone text,
    country text DEFAULT 'Vietnam'::text,
    address text,
    role text DEFAULT 'CUSTOMER'::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Data for Name: admin_accounts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.admin_accounts (id, "emailIndex", "emailEnc", "nameEnc", "passwordHash", role, "isActive", "failedAttempts", "lockedUntil", "lastLoginAt", "createdAt", "updatedAt") FROM stdin;
cmwpuh8bu00002lsns5h4v4h2	6bf31b8361dd68e84198e77db7325b3fecfaaa4b0a430bcc890e0024140d44f7	v1.+XjlGlFQYkkxDtT/.TPG7F36ZLgHqC1PJJuCx/A==.9gyZ7ZOaTouU6je63U1PUC2yyLE5kqNl	v1.huUAKFqgkNlTz7ds.BMbJMAiuPXgPOoBf0FIjGQ==.H1lKcvoCDzDBS9yAqq7ASEty	$2b$12$oWgao5WprIeCqHbLEy0ts.yooKjBi/FrFThMgqWXZqJHaaeTMW73y	MANAGER	t	0	\N	\N	2026-11-21 03:24:51.69	2026-11-21 03:24:51.69
cmwpuha9l0000u52x28a8jwbx	67a09f994b9197a2b88437b5c7419551cabf23f03ac0c1aa318f0725a8dd53aa	v1.bLTtPlPskZ8JXJuR.OeVO8dcDFDfcENM7nC+2LA==.dSPGqGA1DPoTYBI5YKwaJYeJvWeg	v1.MCl5u1IU6gxYyB4z.GF7hsaTM8kTLQYNyjDDoyw==.7MoB05X7KL8hiszBI5bEWaYosnE=	$2b$12$r/CogiAlsu.Bzyn0FZSPFens83ZFqnR24bmTPhmsuvXJ.3KPWMJmO	SALE	t	0	\N	\N	2026-11-21 03:24:54.202	2026-11-21 03:24:54.202
cmwpuh6m600007sgwfrxw2khf	65b3a6eedd0f7b4e42527a160d11c7ee795bed37e6b5653b9abd7f56b3f0cd32	v1.qVxfysNXFbAd56cr.xGU8GeWWLn08zB9wvtUxrA==.QK72UROOUHxeUCAlPa3hci9O/6JERQ==	v1.0KUycTuD9qr4+b5C.oxrYQgaWFsEEqrEja3tsVA==.Zc7p45MVErzfX6RgAmgg	$2b$12$cz2TiOx4h1GOsdjXxoccJuzPUPp9dDvOAo5OnpMNyms.FkWR4F3V2	ADMIN	t	0	\N	2026-11-21 03:43:02.564	2026-11-21 03:24:49.47	2026-11-21 03:43:02.571
\.


--
-- Data for Name: contact_messages; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.contact_messages (id, name, email, phone, company, subject, message, status, "createdAt") FROM stdin;
\.


--
-- Data for Name: order_items; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.order_items (id, "orderId", "productId", "productTitleVi", "productTitleEn", "optionLabel", packaging, unit, quantity, price, "customNotes") FROM stdin;
\.


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.orders (id, "orderNumber", "orderType", status, "customerName", "customerEmail", "customerPhone", "customerCompany", "customerTaxId", "customerCountry", address, incoterms, notes, "salesNotes", subtotal, "shippingFee", discount, total, "paymentMethod", "paymentStatus", "userId", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.products (id, slug, category, "titleVi", "titleEn", "subtitleVi", "subtitleEn", "badgeVi", "badgeEn", "shortDescVi", "shortDescEn", "fullDescVi", "fullDescEn", images, specs, moq, "shelfLife", temperature, packaging, "isRetail", "retailPrice", "retailOriginalPrice", "retailStock", "retailWeight", "isActive", "isFeatured", "sortOrder", data, "createdAt", "updatedAt") FROM stdin;
frozen-mango	xoai-cat-chu-cap-dong-iqf	frozen	Xoài Cát Chu Cấp Đông Cắt Má / Hạt Lựu	IQF Frozen Mango Halves & Dices	Cắt má má xoài hoặc hạt lựu 10x10mm, cấp đông IQF dải nhiệt -18°C xuất khẩu.	Uniform mango cheeks and 10x10mm diced cubes, IQF blast frozen at -18°C.	\N	\N	Cắt má má xoài hoặc hạt lựu 10x10mm, cấp đông IQF dải nhiệt -18°C xuất khẩu.	Uniform mango cheeks and 10x10mm diced cubes, IQF blast frozen at -18°C.	\N	\N	{/assets/images/products/product_mango_pic1.webp,/assets/images/products/product_mango_pic2.webp,/assets/images/products/product_mango_pack.webp}	{"moisture": "Nhiệt độ: -18°C", "packaging": {"en": "1kg, 2.5kg PE polybags or 10kg bulk export cartons", "vi": "Túi PE 1kg, 2.5kg hoặc thùng carton xuất khẩu 10kg"}, "shelfLife": {"en": "24 months at -18°C storage", "vi": "24 tháng ở nhiệt độ -18°C"}, "ingredients": {"en": "100% Premium Vietnamese Cat Chu mango", "vi": "100% Xoài Cát Chu tươi ngọt tự nhiên"}, "storageTemp": {"en": "Store below -18°C", "vi": "Bảo quản âm sâu -18°C"}, "techProcess": {"en": "Mechanical peeling, precise dicing, fluidized bed IQF freezing", "vi": "Gọt vỏ cơ học, cắt định hình và cấp đông tầng sôi IQF"}, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	500 kg	24 tháng ở nhiệt độ -18°C	Bảo quản âm sâu -18°C	Túi PE 1kg, 2.5kg hoặc thùng carton xuất khẩu 10kg	t	59000	\N	100	Túi 500g	t	t	0	{"id": "frozen-mango", "moq": "500 kg", "slug": "xoai-cat-chu-cap-dong-iqf", "title": {"en": "IQF Frozen Mango Halves & Dices", "vi": "Xoài Cát Chu Cấp Đông Cắt Má / Hạt Lựu"}, "images": {"main": "/assets/images/products/product_mango_pic1.webp", "pack": "/assets/images/products/product_mango_pack.webp", "detail": "/assets/images/products/product_mango_pic2.webp"}, "category": "frozen", "featured": true, "moisture": "Nhiệt độ: -18°C", "subtitle": {"en": "Uniform mango cheeks and 10x10mm diced cubes, IQF blast frozen at -18°C.", "vi": "Cắt má má xoài hoặc hạt lựu 10x10mm, cấp đông IQF dải nhiệt -18°C xuất khẩu."}, "packaging": {"en": "1kg, 2.5kg PE polybags or 10kg bulk export cartons", "vi": "Túi PE 1kg, 2.5kg hoặc thùng carton xuất khẩu 10kg"}, "shelfLife": {"en": "24 months at -18°C storage", "vi": "24 tháng ở nhiệt độ -18°C"}, "retailUnit": "Túi 500g", "ingredients": {"en": "100% Premium Vietnamese Cat Chu mango", "vi": "100% Xoài Cát Chu tươi ngọt tự nhiên"}, "retailPrice": 59000, "storageTemp": {"en": "Store below -18°C", "vi": "Bảo quản âm sâu -18°C"}, "techProcess": {"en": "Mechanical peeling, precise dicing, fluidized bed IQF freezing", "vi": "Gọt vỏ cơ học, cắt định hình và cấp đông tầng sôi IQF"}, "originalPrice": 0, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	2026-11-21 02:47:05.791	2026-11-21 02:47:39.748
frozen-dragonfruit	thanh-long-do-cap-dong-iqf	frozen	Thanh Long Đỏ Cấp Đông Cắt Khối IQF	IQF Frozen Red Dragon Fruit Chunks	Thanh long ruột đỏ cắt khối 15x15mm, cấp đông sâu giữ nguyên hàm lượng sắc tố đỏ.	15x15mm diced cubes, rapid freezing preserving deep natural red color.	\N	\N	Thanh long ruột đỏ cắt khối 15x15mm, cấp đông sâu giữ nguyên hàm lượng sắc tố đỏ.	15x15mm diced cubes, rapid freezing preserving deep natural red color.	\N	\N	{/assets/images/products/product_dragonfruit_pic1.webp,/assets/images/products/product_dragonfruit_pic2.webp,/assets/images/products/product_durian_pack.webp}	{"moisture": "Nhiệt độ: -18°C", "packaging": {"en": "10kg export carton with blue food-grade liner bag", "vi": "Thùng carton 10kg (Túi PE lót xanh đạt chuẩn xuất khẩu)"}, "shelfLife": {"en": "24 months at -18°C storage", "vi": "24 tháng ở nhiệt độ -18°C"}, "ingredients": {"en": "100% Vietnamese fresh red dragon fruit", "vi": "100% Thanh long ruột đỏ Bình Thuận / Long An"}, "storageTemp": {"en": "Store below -18°C", "vi": "Bảo quản âm sâu -18°C"}, "techProcess": {"en": "Ozone wash sanitation, cubic slicing, high-velocity IQF freezing", "vi": "Rửa ozone khử khuẩn, cắt lập phương đồng đều và cấp đông IQF"}, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	500 kg	24 tháng ở nhiệt độ -18°C	Bảo quản âm sâu -18°C	Thùng carton 10kg (Túi PE lót xanh đạt chuẩn xuất khẩu)	t	49000	\N	100	Túi 500g	t	t	0	{"id": "frozen-dragonfruit", "moq": "500 kg", "slug": "thanh-long-do-cap-dong-iqf", "title": {"en": "IQF Frozen Red Dragon Fruit Chunks", "vi": "Thanh Long Đỏ Cấp Đông Cắt Khối IQF"}, "images": {"main": "/assets/images/products/product_dragonfruit_pic1.webp", "pack": "/assets/images/products/product_durian_pack.webp", "detail": "/assets/images/products/product_dragonfruit_pic2.webp"}, "category": "frozen", "featured": true, "moisture": "Nhiệt độ: -18°C", "subtitle": {"en": "15x15mm diced cubes, rapid freezing preserving deep natural red color.", "vi": "Thanh long ruột đỏ cắt khối 15x15mm, cấp đông sâu giữ nguyên hàm lượng sắc tố đỏ."}, "packaging": {"en": "10kg export carton with blue food-grade liner bag", "vi": "Thùng carton 10kg (Túi PE lót xanh đạt chuẩn xuất khẩu)"}, "shelfLife": {"en": "24 months at -18°C storage", "vi": "24 tháng ở nhiệt độ -18°C"}, "retailUnit": "Túi 500g", "ingredients": {"en": "100% Vietnamese fresh red dragon fruit", "vi": "100% Thanh long ruột đỏ Bình Thuận / Long An"}, "retailPrice": 49000, "storageTemp": {"en": "Store below -18°C", "vi": "Bảo quản âm sâu -18°C"}, "techProcess": {"en": "Ozone wash sanitation, cubic slicing, high-velocity IQF freezing", "vi": "Rửa ozone khử khuẩn, cắt lập phương đồng đều và cấp đông IQF"}, "originalPrice": 0, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	2026-11-21 02:47:05.798	2026-11-21 02:47:39.752
frozen-passion-fruit	chanh-day-cap-dong-nguyen-chat	frozen	Chanh Dây Cấp Đông (Có Hạt & Không Hạt)	Frozen Passion Fruit Puree & Seeds	Dịch chanh dây nguyên chất thơm đậm đà, cấp đông sâu -18°C đóng phuy hoặc xô.	100% natural passion fruit puree with or without seeds, frozen at -18°C.	\N	\N	Dịch chanh dây nguyên chất thơm đậm đà, cấp đông sâu -18°C đóng phuy hoặc xô.	100% natural passion fruit puree with or without seeds, frozen at -18°C.	\N	\N	{/assets/images/products/product_durian_pic1.webp,/assets/images/products/product_mango_pic2.webp,/assets/images/products/product_durian_pack.webp}	{"moisture": "Nhiệt độ: -18°C", "packaging": {"en": "20kg carton with aseptic bag or 190kg steel drum", "vi": "Thùng carton 20kg (Túi vô trùng Aseptic) hoặc phuy kim loại 190kg"}, "shelfLife": {"en": "24 months at -18°C storage", "vi": "24 tháng ở nhiệt độ -18°C"}, "ingredients": {"en": "100% Natural purple passion fruit pulp", "vi": "100% Nước cốt và thịt chanh dây tím Tây Nguyên"}, "storageTemp": {"en": "Store below -18°C", "vi": "Bảo quản âm sâu -18°C"}, "techProcess": {"en": "Automated deseeding, centrifugal filtering, cryogenic freezer blast", "vi": "Tách vỏ tự động, ly tâm kiểm soát hạt và cấp đông sâu buồng lạnh"}, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	300 kg	24 tháng ở nhiệt độ -18°C	Bảo quản âm sâu -18°C	Thùng carton 20kg (Túi vô trùng Aseptic) hoặc phuy kim loại 190kg	t	65000	\N	100	Túi 500g	t	t	0	{"id": "frozen-passion-fruit", "moq": "300 kg", "slug": "chanh-day-cap-dong-nguyen-chat", "title": {"en": "Frozen Passion Fruit Puree & Seeds", "vi": "Chanh Dây Cấp Đông (Có Hạt & Không Hạt)"}, "images": {"main": "/assets/images/products/product_durian_pic1.webp", "pack": "/assets/images/products/product_durian_pack.webp", "detail": "/assets/images/products/product_mango_pic2.webp"}, "category": "frozen", "featured": true, "moisture": "Nhiệt độ: -18°C", "subtitle": {"en": "100% natural passion fruit puree with or without seeds, frozen at -18°C.", "vi": "Dịch chanh dây nguyên chất thơm đậm đà, cấp đông sâu -18°C đóng phuy hoặc xô."}, "packaging": {"en": "20kg carton with aseptic bag or 190kg steel drum", "vi": "Thùng carton 20kg (Túi vô trùng Aseptic) hoặc phuy kim loại 190kg"}, "shelfLife": {"en": "24 months at -18°C storage", "vi": "24 tháng ở nhiệt độ -18°C"}, "retailUnit": "Túi 500g", "ingredients": {"en": "100% Natural purple passion fruit pulp", "vi": "100% Nước cốt và thịt chanh dây tím Tây Nguyên"}, "retailPrice": 65000, "storageTemp": {"en": "Store below -18°C", "vi": "Bảo quản âm sâu -18°C"}, "techProcess": {"en": "Automated deseeding, centrifugal filtering, cryogenic freezer blast", "vi": "Tách vỏ tự động, ly tâm kiểm soát hạt và cấp đông sâu buồng lạnh"}, "originalPrice": 0, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	2026-11-21 02:47:05.805	2026-11-21 02:47:39.758
banana-fd	chuoi-say-thang-hoa	freeze_dried	Chuối Cavendish Sấy Thăng Hoa Cắt Lát	Freeze-Dried Crisp Banana Slices	Độ ẩm < 4.0%, không chiên dầu, giữ trọn hàm lượng Kali và chất xơ tự nhiên.	Moisture < 4.0%, non-fried, preserving potassium and dietary fiber.	\N	\N	Độ ẩm < 4.0%, không chiên dầu, giữ trọn hàm lượng Kali và chất xơ tự nhiên.	Moisture < 4.0%, non-fried, preserving potassium and dietary fiber.	\N	\N	{/assets/images/products/product_banana_pic1.webp,/assets/images/products/product_mango_pic2.webp,/assets/images/products/product_mango_pack.webp}	{"moisture": "< 4.0%", "packaging": {"en": "10kg 5-ply export shipping carton", "vi": "Thùng carton 10kg 5 lớp chuyên dụng xuất khẩu"}, "shelfLife": {"en": "18 months from manufacturing date", "vi": "18 tháng kể từ ngày sản xuất"}, "ingredients": {"en": "100% Ripe natural Cavendish bananas", "vi": "100% Chuối Cavendish chín tự nhiên"}, "storageTemp": {"en": "Ambient room temperature < 25°C, keep dry", "vi": "Nhiệt độ phòng < 25°C, bảo quản nơi khô ráo"}, "techProcess": {"en": "Ripeness checked at 22 Brix, 8mm cross-cut, vacuum sublimation at low pressure", "vi": "Kiểm soát độ chín brix 22, cắt lát 8mm và sấy thăng hoa chân không áp suất thấp"}, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	250 kg	18 tháng kể từ ngày sản xuất	Nhiệt độ phòng < 25°C, bảo quản nơi khô ráo	Thùng carton 10kg 5 lớp chuyên dụng xuất khẩu	t	39000	\N	100	Túi 70g	t	f	0	{"id": "banana-fd", "moq": "250 kg", "slug": "chuoi-say-thang-hoa", "title": {"en": "Freeze-Dried Crisp Banana Slices", "vi": "Chuối Cavendish Sấy Thăng Hoa Cắt Lát"}, "images": {"main": "/assets/images/products/product_banana_pic1.webp", "pack": "/assets/images/products/product_mango_pack.webp", "detail": "/assets/images/products/product_mango_pic2.webp"}, "category": "freeze_dried", "featured": false, "moisture": "< 4.0%", "subtitle": {"en": "Moisture < 4.0%, non-fried, preserving potassium and dietary fiber.", "vi": "Độ ẩm < 4.0%, không chiên dầu, giữ trọn hàm lượng Kali và chất xơ tự nhiên."}, "packaging": {"en": "10kg 5-ply export shipping carton", "vi": "Thùng carton 10kg 5 lớp chuyên dụng xuất khẩu"}, "shelfLife": {"en": "18 months from manufacturing date", "vi": "18 tháng kể từ ngày sản xuất"}, "retailUnit": "Túi 70g", "ingredients": {"en": "100% Ripe natural Cavendish bananas", "vi": "100% Chuối Cavendish chín tự nhiên"}, "retailPrice": 39000, "storageTemp": {"en": "Ambient room temperature < 25°C, keep dry", "vi": "Nhiệt độ phòng < 25°C, bảo quản nơi khô ráo"}, "techProcess": {"en": "Ripeness checked at 22 Brix, 8mm cross-cut, vacuum sublimation at low pressure", "vi": "Kiểm soát độ chín brix 22, cắt lát 8mm và sấy thăng hoa chân không áp suất thấp"}, "originalPrice": 0, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	2026-11-21 02:47:05.841	2026-11-21 02:47:39.778
mango-fd	xoai-say-thang-hoa	freeze_dried	Xoài Sấy Thăng Hoa Cắt Lát	Freeze-Dried Mango Slices	Xoài Cát Chu cắt lát sấy giòn xốp, độ ẩm < 5.0%, giàu Vitamin C tự nhiên.	Crisp Cat Chu mango slices, moisture < 5.0%, rich in natural Vitamin C.	\N	\N	Xoài Cát Chu cắt lát sấy giòn xốp, độ ẩm < 5.0%, giàu Vitamin C tự nhiên.	Crisp Cat Chu mango slices, moisture < 5.0%, rich in natural Vitamin C.	Xoài Sấy Thăng Hoa Cắt Lát được chế biến trên dây chuyền hiện đại của Vietcold Chain (VCC). Xoài Cát Chu cắt lát sấy giòn xốp, độ ẩm < 5.0%, giàu Vitamin C tự nhiên. Sản phẩm giữ trọn vẹn hương vị tự nhiên, cấu trúc và hàm lượng dinh dưỡng vốn có của nông sản tươi, đạt đầy đủ các tiêu chuẩn kiểm nghiệm an toàn thực phẩm quốc tế.	Xoài Sấy Thăng Hoa Cắt Lát được chế biến trên dây chuyền hiện đại của Vietcold Chain (VCC). Xoài Cát Chu cắt lát sấy giòn xốp, độ ẩm < 5.0%, giàu Vitamin C tự nhiên. Sản phẩm giữ trọn vẹn hương vị tự nhiên, cấu trúc và hàm lượng dinh dưỡng vốn có của nông sản tươi, đạt đầy đủ các tiêu chuẩn kiểm nghiệm an toàn thực phẩm quốc tế.	{/assets/images/products/product_mango_pic1.webp,/assets/images/products/product_mango_pic2.webp,/assets/images/products/product_mango_pack.webp}	{"options": [{"label": "Túi 100g", "price": 500000, "weight": "Túi 100g", "originalPrice": 0}, {"label": "Túi 120g", "price": 85000, "weight": "120g", "originalPrice": 0}, {"label": "Combo 3 túi 120g", "price": 239000, "weight": "360g", "originalPrice": 0}, {"label": "Gói mới", "price": 99000, "weight": "100g", "originalPrice": 0}], "moisture": "< 5.0%", "packaging": {"en": "10kg export carton with moisture-barrier aluminum bags", "vi": "Thùng carton 10kg tiêu chuẩn xuất khẩu, túi màng nhôm chống ẩm"}, "shelfLife": {"en": "18 months from manufacturing date", "vi": "18 tháng kể từ ngày sản xuất"}, "highlights": ["100% nguyên liệu tuyển chọn (100% Xoài Cát Chu / Cát Hòa Lộc chín tự nhiên)", "Công nghệ chế biến: Cắt lát đồng đều 7mm, cấp đông IQF và sấy thăng hoa chân không", "Không chất bảo quản độc hại, giữ trọn hương vị và dưỡng chất tự nhiên", "Đạt tiêu chuẩn chứng nhận: FDA, HACCP, ISO 22000, HALAL"], "ingredients": {"en": "100% Selected tropical ripe mango", "vi": "100% Xoài Cát Chu / Cát Hòa Lộc chín tự nhiên"}, "storageTemp": {"en": "Ambient 20°C - 25°C, relative humidity < 60%", "vi": "Nhiệt độ phòng 20°C - 25°C, độ ẩm không khí < 60%"}, "techProcess": {"en": "Uniform 7mm slicing, IQF freezing followed by vacuum freeze-drying", "vi": "Cắt lát đồng đều 7mm, cấp đông IQF và sấy thăng hoa chân không"}, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	300 kg	18 tháng kể từ ngày sản xuất	Nhiệt độ phòng 20°C - 25°C, độ ẩm không khí < 60%	Thùng carton 10kg tiêu chuẩn xuất khẩu, túi màng nhôm chống ẩm	t	500000	\N	100	Túi 100g	t	t	0	{"id": "mango-fd", "moq": "300 kg", "sku": "VCC-MANGO-FD", "slug": "xoai-say-thang-hoa", "title": {"en": "Freeze-Dried Mango Slices", "vi": "Xoài Sấy Thăng Hoa Cắt Lát"}, "images": {"main": "/assets/images/products/product_mango_pic1.webp", "pack": "/assets/images/products/product_mango_pack.webp", "detail": "/assets/images/products/product_mango_pic2.webp"}, "origin": "Việt Nam (Nhà máy Vietcold Chain)", "category": "freeze_dried", "featured": true, "moisture": "< 5.0%", "subtitle": {"en": "Crisp Cat Chu mango slices, moisture < 5.0%, rich in natural Vitamin C.", "vi": "Xoài Cát Chu cắt lát sấy giòn xốp, độ ẩm < 5.0%, giàu Vitamin C tự nhiên."}, "packaging": {"en": "10kg export carton with moisture-barrier aluminum bags", "vi": "Thùng carton 10kg tiêu chuẩn xuất khẩu, túi màng nhôm chống ẩm"}, "shelfLife": {"en": "18 months from manufacturing date", "vi": "18 tháng kể từ ngày sản xuất"}, "highlights": ["100% nguyên liệu tuyển chọn (100% Xoài Cát Chu / Cát Hòa Lộc chín tự nhiên)", "Công nghệ chế biến: Cắt lát đồng đều 7mm, cấp đông IQF và sấy thăng hoa chân không", "Không chất bảo quản độc hại, giữ trọn hương vị và dưỡng chất tự nhiên", "Đạt tiêu chuẩn chứng nhận: FDA, HACCP, ISO 22000, HALAL"], "retailUnit": "Túi 100g", "description": {"en": "Xoài Sấy Thăng Hoa Cắt Lát được chế biến trên dây chuyền hiện đại của Vietcold Chain (VCC). Xoài Cát Chu cắt lát sấy giòn xốp, độ ẩm < 5.0%, giàu Vitamin C tự nhiên. Sản phẩm giữ trọn vẹn hương vị tự nhiên, cấu trúc và hàm lượng dinh dưỡng vốn có của nông sản tươi, đạt đầy đủ các tiêu chuẩn kiểm nghiệm an toàn thực phẩm quốc tế.", "vi": "Xoài Sấy Thăng Hoa Cắt Lát được chế biến trên dây chuyền hiện đại của Vietcold Chain (VCC). Xoài Cát Chu cắt lát sấy giòn xốp, độ ẩm < 5.0%, giàu Vitamin C tự nhiên. Sản phẩm giữ trọn vẹn hương vị tự nhiên, cấu trúc và hàm lượng dinh dưỡng vốn có của nông sản tươi, đạt đầy đủ các tiêu chuẩn kiểm nghiệm an toàn thực phẩm quốc tế."}, "ingredients": {"en": "100% Selected tropical ripe mango", "vi": "100% Xoài Cát Chu / Cát Hòa Lộc chín tự nhiên"}, "retailPrice": 500000, "stockStatus": "in_stock", "storageTemp": {"en": "Ambient 20°C - 25°C, relative humidity < 60%", "vi": "Nhiệt độ phòng 20°C - 25°C, độ ẩm không khí < 60%"}, "techProcess": {"en": "Uniform 7mm slicing, IQF freezing followed by vacuum freeze-drying", "vi": "Cắt lát đồng đều 7mm, cấp đông IQF và sấy thăng hoa chân không"}, "originalPrice": 0, "retailOptions": [{"label": "Túi 100g", "price": 500000, "weight": "Túi 100g", "originalPrice": 0}, {"label": "Túi 120g", "price": 85000, "weight": "120g", "originalPrice": 0}, {"label": "Combo 3 túi 120g", "price": 239000, "weight": "360g", "originalPrice": 0}, {"label": "Gói mới", "price": 99000, "weight": "100g", "originalPrice": 0}], "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	2026-11-21 02:47:05.821	2026-11-21 02:47:39.767
dragonfruit-fd	thanh-long-say-thang-hoa	freeze_dried	Thanh Long Đỏ Sấy Thăng Hoa Cắt Lát	Freeze-Dried Red Dragon Fruit Slices	Giữ sắc tố Betacyanin tự nhiên, hạt giòn rụm, độ ẩm < 4.8%.	Natural color from Betacyanin, crisp seeds, moisture < 4.8%.	\N	\N	Giữ sắc tố Betacyanin tự nhiên, hạt giòn rụm, độ ẩm < 4.8%.	Natural color from Betacyanin, crisp seeds, moisture < 4.8%.	\N	\N	{/assets/images/products/product_dragonfruit_pic1.webp,/assets/images/products/product_dragonfruit_pic2.webp,/assets/images/products/product_mango_pack.webp}	{"moisture": "< 4.8%", "packaging": {"en": "10kg 5-ply carton with airtight multi-layer barrier bags", "vi": "Thùng carton 5 lớp 10kg, túi màng nhôm chuyên dụng"}, "shelfLife": {"en": "18 months from manufacturing date", "vi": "18 tháng kể từ ngày sản xuất"}, "ingredients": {"en": "100% Pure Vietnamese red-flesh dragon fruit", "vi": "100% Thanh long ruột đỏ tự nhiên"}, "storageTemp": {"en": "Room temperature < 24°C, dry storage conditions", "vi": "Nhiệt độ phòng < 24°C, bảo quản nơi khô ráo"}, "techProcess": {"en": "Diced cubes or 7mm wheel slices, freeze-dried to retain active pigments", "vi": "Cắt khoanh tròn hoặc hạt lựu 7mm, sấy thăng hoa giữ nguyên sắc tố sinh học"}, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	200 kg	18 tháng kể từ ngày sản xuất	Nhiệt độ phòng < 24°C, bảo quản nơi khô ráo	Thùng carton 5 lớp 10kg, túi màng nhôm chuyên dụng	t	42000	\N	100	Túi 50g	t	t	0	{"id": "dragonfruit-fd", "moq": "200 kg", "slug": "thanh-long-say-thang-hoa", "title": {"en": "Freeze-Dried Red Dragon Fruit Slices", "vi": "Thanh Long Đỏ Sấy Thăng Hoa Cắt Lát"}, "images": {"main": "/assets/images/products/product_dragonfruit_pic1.webp", "pack": "/assets/images/products/product_mango_pack.webp", "detail": "/assets/images/products/product_dragonfruit_pic2.webp"}, "category": "freeze_dried", "featured": true, "moisture": "< 4.8%", "subtitle": {"en": "Natural color from Betacyanin, crisp seeds, moisture < 4.8%.", "vi": "Giữ sắc tố Betacyanin tự nhiên, hạt giòn rụm, độ ẩm < 4.8%."}, "packaging": {"en": "10kg 5-ply carton with airtight multi-layer barrier bags", "vi": "Thùng carton 5 lớp 10kg, túi màng nhôm chuyên dụng"}, "shelfLife": {"en": "18 months from manufacturing date", "vi": "18 tháng kể từ ngày sản xuất"}, "retailUnit": "Túi 50g", "ingredients": {"en": "100% Pure Vietnamese red-flesh dragon fruit", "vi": "100% Thanh long ruột đỏ tự nhiên"}, "retailPrice": 42000, "storageTemp": {"en": "Room temperature < 24°C, dry storage conditions", "vi": "Nhiệt độ phòng < 24°C, bảo quản nơi khô ráo"}, "techProcess": {"en": "Diced cubes or 7mm wheel slices, freeze-dried to retain active pigments", "vi": "Cắt khoanh tròn hoặc hạt lựu 7mm, sấy thăng hoa giữ nguyên sắc tố sinh học"}, "originalPrice": 0, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	2026-11-21 02:47:05.828	2026-11-21 02:47:39.771
yogurt-cube-fd	sua-chua-say-thang-hoa	freeze_dried	Sữa Chua Sấy Thăng Hoa Viên Lập Phương	Freeze-Dried Probiotic Yogurt Cubes	Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, độ ẩm < 3.5%.	Retains over 1 billion active CFU probiotics per 100g, moisture < 3.5%.	\N	\N	Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, độ ẩm < 3.5%.	Retains over 1 billion active CFU probiotics per 100g, moisture < 3.5%.	Sữa Chua Sấy Thăng Hoa Viên Lập Phương được chế biến trên dây chuyền hiện đại của Vietcold Chain (VCC). Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, độ ẩm < 3.5%. Sản phẩm giữ trọn vẹn hương vị tự nhiên, cấu trúc và hàm lượng dinh dưỡng vốn có của nông sản tươi, đạt đầy đủ các tiêu chuẩn kiểm nghiệm an toàn thực phẩm quốc tế.	Sữa Chua Sấy Thăng Hoa Viên Lập Phương được chế biến trên dây chuyền hiện đại của Vietcold Chain (VCC). Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, độ ẩm < 3.5%. Sản phẩm giữ trọn vẹn hương vị tự nhiên, cấu trúc và hàm lượng dinh dưỡng vốn có của nông sản tươi, đạt đầy đủ các tiêu chuẩn kiểm nghiệm an toàn thực phẩm quốc tế.	{/assets/images/products/product_yogurt_cube_pic1.webp,/assets/images/products/product_yogurt_cube_pic2.webp,/assets/images/products/product_durian_pack.webp}	{"options": [{"label": "500g", "price": 50000, "weight": "500g", "originalPrice": 0}, {"label": "Túi 45g (Vị Việt quất)", "price": 48000, "weight": "45g", "originalPrice": 0}, {"label": "Combo 2 vị Dâu & Việt Quất", "price": 89000, "weight": "90g", "originalPrice": 0}, {"label": "Gói mới", "price": 99000, "weight": "100g", "originalPrice": 0}], "moisture": "< 3.5%", "packaging": {"en": "8kg carton (tin cans, composite canisters or OEM pouches)", "vi": "Thùng carton 8kg (Hộp thiếc, lon composite hoặc túi zip OEM)"}, "shelfLife": {"en": "12 months from manufacturing date", "vi": "12 tháng kể từ ngày sản xuất"}, "highlights": ["100% nguyên liệu tuyển chọn (Sữa tươi lên men, chủng lợi khuẩn L. bulgaricus, S. thermophilus, trái cây nghiền)", "Công nghệ chế biến: Định hình khối lập phương 12mm x 12mm, đông sâu tốc độ cao và sấy chân không", "Không chất bảo quản độc hại, giữ trọn hương vị và dưỡng chất tự nhiên", "Đạt tiêu chuẩn chứng nhận: FDA, HACCP, ISO 22000, HALAL"], "ingredients": {"en": "Fermented whole milk, active L. bulgaricus, S. thermophilus, fruit puree", "vi": "Sữa tươi lên men, chủng lợi khuẩn L. bulgaricus, S. thermophilus, trái cây nghiền"}, "storageTemp": {"en": "Cool dry space < 22°C, humidity < 50%", "vi": "Nơi khô mát < 22°C, độ ẩm < 50%"}, "techProcess": {"en": "Molded 12mm cubes, rapid cryogenic freezing safeguarding probiotic cell walls", "vi": "Định hình khối lập phương 12mm x 12mm, đông sâu tốc độ cao và sấy chân không"}, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	150 kg	12 tháng kể từ ngày sản xuất	Nơi khô mát < 22°C, độ ẩm < 50%	Thùng carton 8kg (Hộp thiếc, lon composite hoặc túi zip OEM)	t	50000	\N	100	500g	t	t	0	{"id": "yogurt-cube-fd", "moq": "150 kg", "sku": "VCC-YOGURT-CUBE-", "slug": "sua-chua-say-thang-hoa", "title": {"en": "Freeze-Dried Probiotic Yogurt Cubes", "vi": "Sữa Chua Sấy Thăng Hoa Viên Lập Phương"}, "images": {"main": "/assets/images/products/product_yogurt_cube_pic1.webp", "pack": "/assets/images/products/product_durian_pack.webp", "detail": "/assets/images/products/product_yogurt_cube_pic2.webp"}, "origin": "Việt Nam (Nhà máy Vietcold Chain)", "category": "freeze_dried", "featured": true, "moisture": "< 3.5%", "subtitle": {"en": "Retains over 1 billion active CFU probiotics per 100g, moisture < 3.5%.", "vi": "Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, độ ẩm < 3.5%."}, "packaging": {"en": "8kg carton (tin cans, composite canisters or OEM pouches)", "vi": "Thùng carton 8kg (Hộp thiếc, lon composite hoặc túi zip OEM)"}, "shelfLife": {"en": "12 months from manufacturing date", "vi": "12 tháng kể từ ngày sản xuất"}, "highlights": ["100% nguyên liệu tuyển chọn (Sữa tươi lên men, chủng lợi khuẩn L. bulgaricus, S. thermophilus, trái cây nghiền)", "Công nghệ chế biến: Định hình khối lập phương 12mm x 12mm, đông sâu tốc độ cao và sấy chân không", "Không chất bảo quản độc hại, giữ trọn hương vị và dưỡng chất tự nhiên", "Đạt tiêu chuẩn chứng nhận: FDA, HACCP, ISO 22000, HALAL"], "retailUnit": "500g", "description": {"en": "Sữa Chua Sấy Thăng Hoa Viên Lập Phương được chế biến trên dây chuyền hiện đại của Vietcold Chain (VCC). Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, độ ẩm < 3.5%. Sản phẩm giữ trọn vẹn hương vị tự nhiên, cấu trúc và hàm lượng dinh dưỡng vốn có của nông sản tươi, đạt đầy đủ các tiêu chuẩn kiểm nghiệm an toàn thực phẩm quốc tế.", "vi": "Sữa Chua Sấy Thăng Hoa Viên Lập Phương được chế biến trên dây chuyền hiện đại của Vietcold Chain (VCC). Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, độ ẩm < 3.5%. Sản phẩm giữ trọn vẹn hương vị tự nhiên, cấu trúc và hàm lượng dinh dưỡng vốn có của nông sản tươi, đạt đầy đủ các tiêu chuẩn kiểm nghiệm an toàn thực phẩm quốc tế."}, "ingredients": {"en": "Fermented whole milk, active L. bulgaricus, S. thermophilus, fruit puree", "vi": "Sữa tươi lên men, chủng lợi khuẩn L. bulgaricus, S. thermophilus, trái cây nghiền"}, "retailPrice": 50000, "stockStatus": "in_stock", "storageTemp": {"en": "Cool dry space < 22°C, humidity < 50%", "vi": "Nơi khô mát < 22°C, độ ẩm < 50%"}, "techProcess": {"en": "Molded 12mm cubes, rapid cryogenic freezing safeguarding probiotic cell walls", "vi": "Định hình khối lập phương 12mm x 12mm, đông sâu tốc độ cao và sấy chân không"}, "originalPrice": 0, "retailOptions": [{"label": "500g", "price": 50000, "weight": "500g", "originalPrice": 0}, {"label": "Túi 45g (Vị Việt quất)", "price": 48000, "weight": "45g", "originalPrice": 0}, {"label": "Combo 2 vị Dâu & Việt Quất", "price": 89000, "weight": "90g", "originalPrice": 0}, {"label": "Gói mới", "price": 99000, "weight": "100g", "originalPrice": 0}], "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	2026-11-21 02:47:05.834	2026-11-21 02:47:39.775
cold-storage-facility	dich-vu-kho-lanh-cong-nghiep	cold_chain	Dịch Vụ Kho Lạnh & Chuỗi Cung Ứng Lạnh	Industrial Cold Storage & Cold Chain Services	Kho lạnh 15.000m² tại Cụm CN Hải Sơn Đức Hòa Đông / KCN Hiệp Phước, dải nhiệt -25°C đến +15°C, quản lý WMS.	15,000m² facility at Hai Son Duc Hoa Dong / Hiep Phuoc IP, temperature range -25°C to +15°C, WMS managed.	\N	\N	Kho lạnh 15.000m² tại Cụm CN Hải Sơn Đức Hòa Đông / KCN Hiệp Phước, dải nhiệt -25°C đến +15°C, quản lý WMS.	15,000m² facility at Hai Son Duc Hoa Dong / Hiep Phuoc IP, temperature range -25°C to +15°C, WMS managed.	\N	\N	{/assets/images/facilities/facility_cold_storage_01.webp,/assets/images/facilities/facility_cold_storage_02.webp,/assets/images/facilities/facility_loading_dock_01.webp}	{"moisture": "N/A (Hạ tầng dịch vụ)", "packaging": {"en": "ISO pallet racking (1000 x 1200mm or 1100 x 1100mm)", "vi": "Lưu trữ pallet tiêu chuẩn ISO 1000 x 1200mm hoặc 1100 x 1100mm"}, "shelfLife": {"en": "Per warehousing service contract SLA", "vi": "Theo thời hạn hợp đồng dịch vụ lưu kho"}, "ingredients": {"en": "Industrial cold chain facility, 24/7 automated IoT temperature monitoring", "vi": "Hạ tầng kho lạnh công nghiệp, hệ thống giám sát nhiệt độ tự động IoT 24/7"}, "storageTemp": {"en": "Chilled (+0°C to +15°C) & Deep-frozen (-18°C to -25°C)", "vi": "Kho mát (+0°C đến +15°C) & Kho cấp đông sâu (-18°C đến -25°C)"}, "techProcess": {"en": "12 reefer container docks with inflatable seals, electric reach trucks, HACCP cleanroom sorting", "vi": "12 cửa xuất nhập container có dock seal bơm hơi, xe nâng điện, phòng sạch phân loại chuẩn HACCP"}, "certifications": ["HACCP", "ISO 22000", "FDA"]}	10 pallet	Theo thời hạn hợp đồng dịch vụ lưu kho	Kho mát (+0°C đến +15°C) & Kho cấp đông sâu (-18°C đến -25°C)	Lưu trữ pallet tiêu chuẩn ISO 1000 x 1200mm hoặc 1100 x 1100mm	f	\N	\N	100	\N	t	t	0	{"id": "cold-storage-facility", "moq": "10 pallet", "slug": "dich-vu-kho-lanh-cong-nghiep", "title": {"en": "Industrial Cold Storage & Cold Chain Services", "vi": "Dịch Vụ Kho Lạnh & Chuỗi Cung Ứng Lạnh"}, "images": {"main": "/assets/images/facilities/facility_cold_storage_01.webp", "pack": "/assets/images/facilities/facility_loading_dock_01.webp", "detail": "/assets/images/facilities/facility_cold_storage_02.webp"}, "category": "cold_chain", "featured": true, "moisture": "N/A (Hạ tầng dịch vụ)", "subtitle": {"en": "15,000m² facility at Hai Son Duc Hoa Dong / Hiep Phuoc IP, temperature range -25°C to +15°C, WMS managed.", "vi": "Kho lạnh 15.000m² tại Cụm CN Hải Sơn Đức Hòa Đông / KCN Hiệp Phước, dải nhiệt -25°C đến +15°C, quản lý WMS."}, "packaging": {"en": "ISO pallet racking (1000 x 1200mm or 1100 x 1100mm)", "vi": "Lưu trữ pallet tiêu chuẩn ISO 1000 x 1200mm hoặc 1100 x 1100mm"}, "shelfLife": {"en": "Per warehousing service contract SLA", "vi": "Theo thời hạn hợp đồng dịch vụ lưu kho"}, "ingredients": {"en": "Industrial cold chain facility, 24/7 automated IoT temperature monitoring", "vi": "Hạ tầng kho lạnh công nghiệp, hệ thống giám sát nhiệt độ tự động IoT 24/7"}, "storageTemp": {"en": "Chilled (+0°C to +15°C) & Deep-frozen (-18°C to -25°C)", "vi": "Kho mát (+0°C đến +15°C) & Kho cấp đông sâu (-18°C đến -25°C)"}, "techProcess": {"en": "12 reefer container docks with inflatable seals, electric reach trucks, HACCP cleanroom sorting", "vi": "12 cửa xuất nhập container có dock seal bơm hơi, xe nâng điện, phòng sạch phân loại chuẩn HACCP"}, "certifications": ["HACCP", "ISO 22000", "FDA"]}	2026-11-21 02:47:05.848	2026-11-21 02:47:39.781
retail-mango-fd	xoai-cat-chu-say-thang-hoa-60g-120g	retail_fruit	Xoài Cát Chu Sấy Thăng Hoa Cắt Lát	Freeze-Dried Cat Chu Mango Slices	Xoài Cát Chu Đồng Tháp cắt lát 7mm, giữ trọn hàm lượng Vitamin C	Even 7mm Cat Chu mango slices, preserving natural Vitamin C	Giàu Vitamin C	Rich in Vitamin C	Xoài Cát Chu Đồng Tháp cắt lát 7mm, giữ trọn hàm lượng Vitamin C	Even 7mm Cat Chu mango slices, preserving natural Vitamin C	Xoài Cát Chu được tuyển chọn từ vùng trồng đạt chuẩn, cắt lát đồng đều 7mm. Quá trình sấy thăng hoa giữ nguyên màu vàng tự nhiên, vị chua ngọt hài hòa và hàm lượng chất xơ cùng Vitamin C.	Carefully graded Cat Chu mangoes uniformly sliced to 7mm. Freeze-drying preserves the bright natural golden color, balanced sweetness, dietary fiber, and Vitamin C content.	{/assets/images/products/product_mango_pic1.webp,/assets/images/products/product_mango_pack.webp,/assets/images/products/product_mango_pic2.webp}	{"expiry": "12 tháng kể từ ngày sản xuất", "rating": 4.9, "options": [{"label": "Túi 60g", "price": 45000, "weight": "60g", "originalPrice": 0}, {"label": "Túi 120g", "price": 85000, "weight": "120g", "originalPrice": 0}, {"label": "Combo 3 túi 120g", "price": 239000, "weight": "360g", "originalPrice": 0}], "soldCount": 2410, "highlights": ["100% Xoài Cát Chu chín tự nhiên, không pha tạp chất", "Hàm lượng Vitamin C và chất xơ tự nhiên, không cholesterol", "Độ ẩm dưới 5.0%, kết cấu giòn xốp", "Bao bì màng ghép nhôm kín khí, thuận tiện bảo quản và sử dụng"], "ingredients": {"en": "100% Natural Cat Chu Mango", "vi": "100% Xoài Cát Chu tự nhiên"}}	\N	\N	\N	\N	t	45000	0	250	60g	t	t	0	\N	2026-11-21 02:47:05.86	2026-11-21 02:47:39.788
retail-dragonfruit-fd	thanh-long-do-say-thang-hoa-50g-100g	retail_fruit	Thanh Long Đỏ Sấy Thăng Hoa Cắt Lát	Freeze-Dried Red Dragonfruit Slices	Thanh long ruột đỏ cắt lát, giữ sắc tố Betacyanin và hạt giòn tự nhiên	Red-fleshed dragonfruit slices, retaining natural Betacyanin and seed crunch	100% Tự nhiên	100% Natural	Thanh long ruột đỏ cắt lát, giữ sắc tố Betacyanin và hạt giòn tự nhiên	Red-fleshed dragonfruit slices, retaining natural Betacyanin and seed crunch	Chế biến từ thanh long ruột đỏ Bình Thuận tươi, cắt lát tròn 7mm. Công nghệ sấy thăng hoa chân không ở nhiệt độ thấp bảo toàn nguyên vẹn sắc tố Betacyanin, chất chống oxy hóa tự nhiên và chất xơ.	Manufactured from fresh Vietnamese red-flesh dragon fruit, sliced into 7mm rounds. Low-temperature freeze-drying retains natural Betacyanin antioxidants and dietary fiber.	{/assets/images/products/product_dragonfruit_pic1.webp,/assets/images/products/product_dragonfruit_pic2.webp}	{"expiry": "12 tháng kể từ ngày sản xuất", "rating": 4.8, "options": [{"label": "Túi 50g", "price": 42000, "weight": "50g", "originalPrice": 0}, {"label": "Túi 100g", "price": 79000, "weight": "100g", "originalPrice": 0}, {"label": "Combo 3 túi 100g", "price": 219000, "weight": "300g", "originalPrice": 0}], "soldCount": 1690, "highlights": ["100% Thanh long ruột đỏ nguyên chất từ vùng nguyên liệu Bình Thuận", "Màu đỏ tím tự nhiên từ sắc tố Betacyanin, không phẩm màu", "Độ ẩm dưới 4.8%, giữ nguyên hạt giòn tự nhiên", "Bao bì màng nhôm đa lớp chống oxy hóa và ẩm mốc"], "ingredients": {"en": "100% Natural Red Dragonfruit", "vi": "100% Thanh long ruột đỏ tự nhiên"}}	\N	\N	\N	\N	t	42000	0	250	50g	t	f	0	\N	2026-11-21 02:47:05.874	2026-11-21 02:47:39.795
frozen-durian	sau-rieng-cap-dong-iqf	frozen	Sầu Riêng Ri6 Cấp Đông IQF Nguyên Múi	IQF Frozen Ri6 Durian Pulp	Múi sầu riêng tuyển chọn, cấp đông sâu -18°C, giữ nguyên độ ngọt béo tự nhiên.	Select ripe Ri6 pulp, deep-frozen at -18°C, retaining authentic tropical flavor.	\N	\N	Múi sầu riêng tuyển chọn, cấp đông sâu -18°C, giữ nguyên độ ngọt béo tự nhiên.	Select ripe Ri6 pulp, deep-frozen at -18°C, retaining authentic tropical flavor.	\N	\N	{/assets/images/products/product_durian_pic2.webp,/assets/images/products/product_durian_pic1.webp,/assets/images/products/product_durian_pack.webp}	{"moisture": "Nhiệt độ: -18°C", "packaging": {"en": "500g / 1kg vacuum bags or 10kg master export carton", "vi": "Túi hút chân không 500g, 1kg hoặc đóng thùng carton 10kg"}, "shelfLife": {"en": "24 months at -18°C storage", "vi": "24 tháng ở nhiệt độ -18°C"}, "ingredients": {"en": "100% Natural ripe Ri6 durian pulp", "vi": "100% Cơm sầu riêng Ri6 chín tự nhiên"}, "storageTemp": {"en": "Keep deep frozen at -18°C to -25°C", "vi": "Bảo quản âm sâu -18°C đến -25°C"}, "techProcess": {"en": "Class 100k cleanroom separation, ultra-rapid IQF blast freezing", "vi": "Tách múi phòng sạch Class 100.000, cấp đông siêu tốc IQF băng chuyền"}, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	500 kg	24 tháng ở nhiệt độ -18°C	Bảo quản âm sâu -18°C đến -25°C	Túi hút chân không 500g, 1kg hoặc đóng thùng carton 10kg	t	145000	\N	100	Khay 500g	t	t	0	{"id": "frozen-durian", "moq": "500 kg", "slug": "sau-rieng-cap-dong-iqf", "title": {"en": "IQF Frozen Ri6 Durian Pulp", "vi": "Sầu Riêng Ri6 Cấp Đông IQF Nguyên Múi"}, "images": {"main": "/assets/images/products/product_durian_pic2.webp", "pack": "/assets/images/products/product_durian_pack.webp", "detail": "/assets/images/products/product_durian_pic1.webp"}, "category": "frozen", "featured": true, "moisture": "Nhiệt độ: -18°C", "subtitle": {"en": "Select ripe Ri6 pulp, deep-frozen at -18°C, retaining authentic tropical flavor.", "vi": "Múi sầu riêng tuyển chọn, cấp đông sâu -18°C, giữ nguyên độ ngọt béo tự nhiên."}, "packaging": {"en": "500g / 1kg vacuum bags or 10kg master export carton", "vi": "Túi hút chân không 500g, 1kg hoặc đóng thùng carton 10kg"}, "shelfLife": {"en": "24 months at -18°C storage", "vi": "24 tháng ở nhiệt độ -18°C"}, "retailUnit": "Khay 500g", "ingredients": {"en": "100% Natural ripe Ri6 durian pulp", "vi": "100% Cơm sầu riêng Ri6 chín tự nhiên"}, "retailPrice": 145000, "storageTemp": {"en": "Keep deep frozen at -18°C to -25°C", "vi": "Bảo quản âm sâu -18°C đến -25°C"}, "techProcess": {"en": "Class 100k cleanroom separation, ultra-rapid IQF blast freezing", "vi": "Tách múi phòng sạch Class 100.000, cấp đông siêu tốc IQF băng chuyền"}, "originalPrice": 0, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	2026-11-21 02:47:05.741	2026-11-21 02:47:39.718
retail-giftbox-5mix	hop-qua-5-vi-nong-san-say-thang-hoa-premium-vcc	retail_combo	Hộp Trải Nghiệm 5 Vị Nông Sản Sấy Thăng Hoa (280g)	5-Variety Freeze-Dried Tasting Box (280g)	Gồm 5 gói quy cách chuẩn: Sầu riêng, Xoài, Thanh long, Chuối và Viên sữa chua	Contains 5 individual packs: Durian, Mango, Dragonfruit, Banana, and Yogurt Cubes	Hộp 5 Vị (280g)	5-Variety Box	Gồm 5 gói quy cách chuẩn: Sầu riêng, Xoài, Thanh long, Chuối và Viên sữa chua	Contains 5 individual packs: Durian, Mango, Dragonfruit, Banana, and Yogurt Cubes	Hộp tổng hợp 5 dòng sản phẩm sấy thăng hoa tiêu biểu của Vietcold Chain. Thiết kế dạng hộp cứng có quai xách, bảo quản từng gói riêng biệt, phù hợp làm mẫu thử trải nghiệm hoặc quà tặng doanh nghiệp.	Comprehensive tasting set containing 5 signature freeze-dried products by Vietcold Chain. Rigid box packaging with carrying handle, individually sealed packs suitable for corporate gifting or sampling.	{/assets/images/products/product_durian_pack.webp,/assets/images/products/product_mango_pack.webp,/assets/images/products/product_durian_pic1.webp}	{"expiry": "12 tháng kể từ ngày sản xuất", "rating": 5, "options": [{"label": "Hộp 5 Gói (280g)", "price": 249000, "weight": "280g", "originalPrice": 0}, {"label": "Combo 2 Hộp (560g)", "price": 479000, "weight": "560g", "originalPrice": 0}], "soldCount": 3120, "highlights": ["Gồm 5 gói: Sầu riêng Ri6 (50g), Xoài Cát Chu (60g), Thanh long đỏ (50g), Chuối lát (70g), Viên sữa chua (50g)", "Quy cách hộp cứng, chống móp méo và tiện vận chuyển", "100% Nông sản sấy thăng hoa chân không, đạt chuẩn an toàn thực phẩm FDA, HACCP", "Hạn sử dụng 12 tháng, bảo quản ở điều kiện nhiệt độ thường"], "ingredients": {"en": "Assorted pure freeze-dried fruits and probiotic yogurt bites", "vi": "Tổng hợp 5 dòng nông sản và sữa chua sấy thăng hoa nguyên chất"}}	\N	\N	\N	\N	t	249000	0	250	280g	t	t	0	\N	2026-11-21 02:47:05.886	2026-11-21 02:47:39.803
durian-fd	sau-rieng-say-thang-hoa	freeze_dried	Sầu Riêng Sấy Thăng Hoa Nguyên Múi	Freeze-Dried Whole Durian Bites	Độ ẩm < 4.5%, giữ nguyên cấu trúc múi vàng và hương vị tự nhiên.	Moisture < 4.5%, preserving natural aroma and crispy structure.	\N	\N	Độ ẩm < 4.5%, giữ nguyên cấu trúc múi vàng và hương vị tự nhiên.	Moisture < 4.5%, preserving natural aroma and crispy structure.	\N	\N	{/assets/images/products/product_durian_pic1.webp,/assets/images/products/product_durian_pic2.webp,/assets/images/products/product_durian_pack.webp}	{"moisture": "< 4.5%", "packaging": {"en": "10kg 5-ply export carton (1kg x 10 vacuum foil bags or customized OEM retail packaging)", "vi": "Thùng carton 5 lớp 10kg (Túi nhôm chân không 1kg x 10 gói hoặc đóng gói OEM bán lẻ)"}, "shelfLife": {"en": "24 months from manufacturing date", "vi": "24 tháng kể từ ngày sản xuất"}, "ingredients": {"en": "100% Ripe Ri6 / Monthong durian pulp, zero additives, zero preservatives", "vi": "100% Cơm sầu riêng Ri6 / Monthong chín tự nhiên, không phụ gia, không chất bảo quản"}, "storageTemp": {"en": "Below 25°C in a dry environment, avoid direct sunlight", "vi": "Nhiệt độ dưới 25°C, nơi khô ráo thoáng mát, tránh ánh nắng trực tiếp"}, "techProcess": {"en": "Deep-freezing at -40°C, vacuum sublimation inside sealed 20 Pa chamber", "vi": "Cấp đông sâu ở -40°C, sấy thăng hoa chân không trong buồng áp suất 20 Pa"}, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	200 kg	24 tháng kể từ ngày sản xuất	Nhiệt độ dưới 25°C, nơi khô ráo thoáng mát, tránh ánh nắng trực tiếp	Thùng carton 5 lớp 10kg (Túi nhôm chân không 1kg x 10 gói hoặc đóng gói OEM bán lẻ)	t	79000	\N	100	Túi 50g	t	t	0	{"id": "durian-fd", "moq": "200 kg", "slug": "sau-rieng-say-thang-hoa", "title": {"en": "Freeze-Dried Whole Durian Bites", "vi": "Sầu Riêng Sấy Thăng Hoa Nguyên Múi"}, "images": {"main": "/assets/images/products/product_durian_pic1.webp", "pack": "/assets/images/products/product_durian_pack.webp", "detail": "/assets/images/products/product_durian_pic2.webp"}, "category": "freeze_dried", "featured": true, "moisture": "< 4.5%", "subtitle": {"en": "Moisture < 4.5%, preserving natural aroma and crispy structure.", "vi": "Độ ẩm < 4.5%, giữ nguyên cấu trúc múi vàng và hương vị tự nhiên."}, "packaging": {"en": "10kg 5-ply export carton (1kg x 10 vacuum foil bags or customized OEM retail packaging)", "vi": "Thùng carton 5 lớp 10kg (Túi nhôm chân không 1kg x 10 gói hoặc đóng gói OEM bán lẻ)"}, "shelfLife": {"en": "24 months from manufacturing date", "vi": "24 tháng kể từ ngày sản xuất"}, "retailUnit": "Túi 50g", "ingredients": {"en": "100% Ripe Ri6 / Monthong durian pulp, zero additives, zero preservatives", "vi": "100% Cơm sầu riêng Ri6 / Monthong chín tự nhiên, không phụ gia, không chất bảo quản"}, "retailPrice": 79000, "storageTemp": {"en": "Below 25°C in a dry environment, avoid direct sunlight", "vi": "Nhiệt độ dưới 25°C, nơi khô ráo thoáng mát, tránh ánh nắng trực tiếp"}, "techProcess": {"en": "Deep-freezing at -40°C, vacuum sublimation inside sealed 20 Pa chamber", "vi": "Cấp đông sâu ở -40°C, sấy thăng hoa chân không trong buồng áp suất 20 Pa"}, "originalPrice": 0, "certifications": ["FDA", "HACCP", "ISO 22000", "HALAL"]}	2026-11-21 02:47:05.812	2026-11-21 02:47:39.763
retail-durian-fd	sau-rieng-say-thang-hoa-50g-100g	retail_fruit	Sầu Riêng Ri6 Sấy Thăng Hoa Nguyên Múi	Freeze-Dried Ri6 Crispy Durian Bites	100% cơm sầu riêng chín tự nhiên, độ ẩm dưới 4.5%, không dầu chiên	100% natural ripe durian pulp, moisture < 4.5%, non-fried	Độ ẩm < 4.5%	Moisture < 4.5%	100% cơm sầu riêng chín tự nhiên, độ ẩm dưới 4.5%, không dầu chiên	100% natural ripe durian pulp, moisture < 4.5%, non-fried	Chế biến từ 100% cơm sầu riêng Ri6 chín tự nhiên. Công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C) giúp tách ẩm trực tiếp, giữ nguyên cấu trúc múi, hương thơm và giá trị dinh dưỡng của trái cây tươi.	Processed from 100% naturally ripened Ri6 durian. Vacuum freeze-drying at -40°C sublimates ice to vapor, preserving fruit structure, natural aroma, and essential nutrients.	{/assets/images/products/product_durian_pic1.webp,/assets/images/products/product_durian_pack.webp,/assets/images/products/product_durian_pic2.webp}	{"expiry": "12 tháng kể từ ngày sản xuất", "rating": 4.9, "options": [{"label": "Túi 50g", "price": 79000, "weight": "50g", "originalPrice": 0}, {"label": "Túi 100g", "price": 149000, "weight": "100g", "originalPrice": 0}, {"label": "Combo 3 túi 100g", "price": 425000, "weight": "300g", "originalPrice": 0}], "soldCount": 3850, "highlights": ["100% Cơm sầu riêng Ri6 tươi nguyên chất, không chất phụ gia", "Không qua chiên dầu, không thêm đường nhân tạo, không chất bảo quản", "Độ ẩm dưới 4.5%, cấu trúc xốp giòn tự nhiên", "Túi màng nhôm khóa zipper chuyên dụng chống ẩm và cản sáng"], "ingredients": {"en": "100% Natural Ripe Ri6 Durian Pulp", "vi": "100% Cơm sầu riêng Ri6 chín tự nhiên"}}	\N	\N	\N	\N	t	79000	0	250	50g	t	t	0	\N	2026-11-21 02:47:05.853	2026-11-21 02:47:39.785
retail-yogurt-cube-fd	vien-sua-chua-say-thang-hoa-probiotics-45g	retail_yogurt	Viên Sữa Chua Sấy Thăng Hoa Probiotics	Freeze-Dried Probiotic Yogurt Cubes	Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, vị thanh tự nhiên	Retains > 1 Billion active CFU probiotics per 100g, mild natural flavor	Probiotic > 1 Tỷ CFU	Probiotic > 1B CFU	Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, vị thanh tự nhiên	Retains > 1 Billion active CFU probiotics per 100g, mild natural flavor	Sữa chua lên men tự nhiên kết hợp trái cây nghiền, định hình khối lập phương và cấp đông sâu trước khi sấy chân không. Quy trình này bảo toàn cấu trúc màng sinh học và hoạt tính của các chủng lợi khuẩn Bifidobacterium và Lactobacillus.	Naturally fermented yogurt combined with pure fruit puree, molded into cubes and freeze-dried to safeguard live probiotic bacterial cultures including Bifidobacterium and Lactobacillus.	{/assets/images/products/product_yogurt_cube_pic1.webp,/assets/images/products/product_yogurt_cube_pic2.webp}	{"expiry": "12 tháng kể từ ngày sản xuất", "rating": 5, "options": [{"label": "Túi 45g (Vị Dâu tây)", "price": 48000, "weight": "45g", "originalPrice": 0}, {"label": "Túi 45g (Vị Việt quất)", "price": 48000, "weight": "45g", "originalPrice": 0}, {"label": "Combo 2 vị Dâu & Việt Quất", "price": 89000, "weight": "90g", "originalPrice": 0}], "soldCount": 5820, "highlights": ["Bổ sung trên 1 tỷ lợi khuẩn sống (Active CFU) hỗ trợ hệ vi sinh đường ruột", "Định hình viên lập phương 12mm x 12mm, tan dần trong miệng", "Không sử dụng phẩm màu tổng hợp hay chất bảo quản hóa học", "Độ ẩm dưới 3.5%, bảo quản ổn định ở nhiệt độ phòng"], "ingredients": {"en": "Fermented whole milk, fruit puree (strawberry/blueberry), active probiotic cultures", "vi": "Sữa tươi lên men tự nhiên, mứt trái cây nguyên chất (dâu tây/việt quất), men vi sinh probiotics"}}	\N	\N	\N	\N	t	48000	0	250	45g	t	t	0	\N	2026-11-21 02:47:05.867	2026-11-21 02:47:39.792
retail-banana-fd	chuoi-tien-vua-say-thang-hoa-70g	retail_fruit	Chuối Cavendish Sấy Thăng Hoa Cắt Lát	Freeze-Dried Cavendish Banana Slices	Không chiên qua dầu, xốp nhẹ giòn tan, giàu Kali và chất xơ tự nhiên	Non-fried, crisp texture, rich in natural potassium and fiber	Không chiên dầu	Non-Fried	Không chiên qua dầu, xốp nhẹ giòn tan, giàu Kali và chất xơ tự nhiên	Non-fried, crisp texture, rich in natural potassium and fiber	Chuối già Cavendish chín tự nhiên được cắt lát 8mm và sấy thăng hoa chân không. Sản phẩm không qua chiên dầu, giữ lại lượng đường tự nhiên của trái cây, giàu khoáng chất Kali và Magie.	Naturally ripened Cavendish bananas sliced to 8mm and vacuum freeze-dried. Non-fried process preserves natural fruit sugars, dietary fiber, and potassium.	{/assets/images/products/product_banana_pic1.webp}	{"expiry": "12 tháng kể từ ngày sản xuất", "rating": 4.8, "options": [{"label": "Túi 70g", "price": 39000, "weight": "70g", "originalPrice": 0}, {"label": "Combo 2 túi 70g", "price": 72000, "weight": "140g", "originalPrice": 0}, {"label": "Combo 4 túi 70g", "price": 139000, "weight": "280g", "originalPrice": 0}], "soldCount": 1240, "highlights": ["Không sử dụng dầu chiên – Giảm thiểu chất béo bão hòa", "Cung cấp Kali và Magie tự nhiên từ chuối chín", "Độ ẩm dưới 4.0%, xốp giòn và dễ hòa tan", "Đóng gói túi zip tiện lợi cho sử dụng hàng ngày"], "ingredients": {"en": "100% Natural Ripe Cavendish Banana", "vi": "100% Chuối Cavendish chín tự nhiên"}}	\N	\N	\N	\N	t	39000	0	250	70g	t	f	0	\N	2026-11-21 02:47:05.88	2026-11-21 02:47:39.798
retail-frozen-durian	retail-sau-rieng-cap-dong-iqf	retail_fruit	Sầu Riêng Ri6 Cấp Đông IQF Nguyên Múi	IQF Frozen Ri6 Durian Pulp	Múi sầu riêng tuyển chọn, cấp đông sâu -18°C, giữ nguyên độ ngọt béo tự nhiên	Select ripe Ri6 pulp, deep-frozen at -18°C, retaining authentic tropical flavor	Cấp đông IQF -18°C	IQF Frozen -18°C	Múi sầu riêng tuyển chọn, cấp đông sâu -18°C, giữ nguyên độ ngọt béo tự nhiên	Select ripe Ri6 pulp, deep-frozen at -18°C, retaining authentic tropical flavor	Cơm sầu riêng Ri6 chín cây tự nhiên, tách múi trong phòng sạch và cấp đông siêu tốc IQF ở -18°C giúp giữ trọn vị béo ngậy và hương thơm đặc trưng.	Tree-ripened Ri6 durian pulp separated in cleanroom and IQF blast frozen at -18°C.	{/assets/images/products/product_durian_pic2.webp,/assets/images/products/product_durian_pic1.webp,/assets/images/products/product_durian_pack.webp}	{"expiry": "24 tháng ở nhiệt độ -18°C", "rating": 4.9, "options": [{"label": "Khay 500g hút chân không", "price": 145000, "weight": "500g", "originalPrice": 0}, {"label": "Túi 1kg nguyên múi", "price": 275000, "weight": "1kg", "originalPrice": 0}], "soldCount": 2150, "highlights": ["100% cơm sầu riêng Ri6 chín tự nhiên, không chất bảo quản", "Cấp đông siêu tốc IQF giữ nguyên cấu trúc múi, không chảy nước khi rã đông", "Đóng khay hút chân không tiện lợi cho gia đình"], "ingredients": {"en": "100% Natural ripe Ri6 durian pulp", "vi": "100% Cơm sầu riêng Ri6 chín tự nhiên"}}	\N	\N	\N	\N	t	145000	0	250	500g	t	t	0	\N	2026-11-21 02:47:39.805	2026-11-21 02:47:39.805
retail-frozen-mango	retail-xoai-cat-chu-cap-dong-iqf	retail_fruit	Xoài Cát Chu Cấp Đông Cắt Má / Hạt Lựu	IQF Frozen Mango Halves & Dices	Xoài Cát Chu chín ngọt tự nhiên, cắt má & hạt lựu cấp đông IQF tiện lợi	Uniform mango cheeks and diced cubes, IQF blast frozen at -18°C	Cấp đông IQF -18°C	IQF Frozen -18°C	Xoài Cát Chu chín ngọt tự nhiên, cắt má & hạt lựu cấp đông IQF tiện lợi	Uniform mango cheeks and diced cubes, IQF blast frozen at -18°C	Xoài Cát Chu tươi ngọt gọt vỏ, cắt định hình và cấp đông IQF rời từng miếng, tiện lợi dùng ngay cho sinh tố, tráng miệng hoặc ăn lạnh.	Sweet Cat Chu mango peeled, diced, and IQF frozen for smoothies and desserts.	{/assets/images/products/product_mango_pic1.webp,/assets/images/products/product_mango_pic2.webp}	{"expiry": "24 tháng ở nhiệt độ -18°C", "rating": 4.8, "options": [{"label": "Túi 500g (Cắt hạt lựu)", "price": 59000, "weight": "500g", "originalPrice": 0}, {"label": "Túi 1kg (Cắt má / hạt lựu)", "price": 109000, "weight": "1kg", "originalPrice": 0}], "soldCount": 1480, "highlights": ["100% Xoài Cát Chu chín tự nhiên", "Miếng xoài tơi rời, lấy từng phần dễ dàng không bị đóng tảng"], "ingredients": {"en": "100% Fresh Cat Chu Mango", "vi": "100% Xoài Cát Chu tươi tự nhiên"}}	\N	\N	\N	\N	t	59000	0	250	500g	t	f	0	\N	2026-11-21 02:47:39.808	2026-11-21 02:47:39.808
retail-frozen-dragonfruit	retail-thanh-long-do-cap-dong-iqf	retail_fruit	Thanh Long Đỏ Cấp Đông Cắt Khối IQF	IQF Frozen Red Dragon Fruit Chunks	Thanh long ruột đỏ cắt khối vuông vắn, cấp đông IQF giữ trọn vitamin	Diced red dragon fruit cubes, rapid IQF freezing preserving natural color	Cấp đông IQF -18°C	IQF Frozen -18°C	Thanh long ruột đỏ cắt khối vuông vắn, cấp đông IQF giữ trọn vitamin	Diced red dragon fruit cubes, rapid IQF freezing preserving natural color	Thanh long ruột đỏ cắt khối vuông 15x15mm, cấp đông sâu IQF giữ nguyên sắc đỏ tự nhiên, phù hợp làm smoothie bowl và nước ép.	15x15mm diced red dragon fruit cubes, IQF frozen for smoothie bowls and beverages.	{/assets/images/products/product_dragonfruit_pic1.webp,/assets/images/products/product_dragonfruit_pic2.webp}	{"expiry": "24 tháng ở nhiệt độ -18°C", "rating": 4.8, "options": [{"label": "Túi 500g", "price": 49000, "weight": "500g", "originalPrice": 0}, {"label": "Túi 1kg", "price": 89000, "weight": "1kg", "originalPrice": 0}], "soldCount": 1120, "highlights": ["100% Thanh long ruột đỏ tươi ngon", "Giàu chất xơ và chất chống oxy hóa Betacyanin"], "ingredients": {"en": "100% Natural Red Dragon Fruit", "vi": "100% Thanh long ruột đỏ tự nhiên"}}	\N	\N	\N	\N	t	49000	0	250	500g	t	f	0	\N	2026-11-21 02:47:39.81	2026-11-21 02:47:39.81
retail-frozen-passion-fruit	chanh-day-cap-dong-iqf	retail_fruit	Chanh Dây Cấp Đông (Có Hạt & Không Hạt)	Frozen Passion Fruit Puree & Cubes	Cốt chanh dây tím Tây Nguyên nguyên chất cấp đông viên & túi tiện lợi	100% natural purple passion fruit pulp frozen at -18°C	Cấp đông -18°C	Frozen -18°C	Cốt chanh dây tím Tây Nguyên nguyên chất cấp đông viên & túi tiện lợi	100% natural purple passion fruit pulp frozen at -18°C	Nước cốt và thịt chanh dây tím Tây Nguyên 100% nguyên chất, cấp đông giữ trọn hương thơm nồng nàn và vị chua thanh tự nhiên.	100% pure Central Highlands purple passion fruit pulp, deep frozen.	{/assets/images/products/product_durian_pic1.webp,/assets/images/products/product_mango_pic2.webp}	{"expiry": "24 tháng ở nhiệt độ -18°C", "rating": 4.9, "options": [{"label": "Túi 500g (Cốt có hạt)", "price": 65000, "weight": "500g", "originalPrice": 0}, {"label": "Túi 1kg (Cốt nguyên chất)", "price": 119000, "weight": "1kg", "originalPrice": 0}], "soldCount": 1360, "highlights": ["100% dịch chanh dây tươi nguyên chất, không hương liệu", "Tiện lợi pha chế trà trái cây, nước giải khát và làm bánh"], "ingredients": {"en": "100% Natural Purple Passion Fruit Pulp", "vi": "100% Nước cốt và thịt chanh dây tím tự nhiên"}}	\N	\N	\N	\N	t	65000	0	250	500g	t	f	0	\N	2026-11-21 02:47:39.813	2026-11-21 02:47:39.813
\.


--
-- Data for Name: site_settings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.site_settings (id, content, "updatedAt") FROM stdin;
global_cms	{"hotline": "0963.543.039", "wechatId": "vietcoldchain", "certTitle": "FDA • HACCP • CTGCC • ISO • HALAL", "tiktokUrl": "https://www.tiktok.com/@vietcoldchain", "aboutImage": "/assets/images/facilities/facility_cold_storage_01.webp", "certDescEn": "All IQF frozen produce and vacuum freeze-dried goods comply with rigorous international COA testing, plantation origin codes, and customs approvals.", "certDescVi": "Tất cả nông sản cấp đông IQF và sản phẩm sấy thăng hoa của Vietcold Chain đáp ứng đầy đủ hồ sơ kiểm nghiệm COA, mã số vùng trồng và chứng nhận xuất khẩu toàn cầu.", "metric1Val": "15.000 m²", "metric2Val": "120 Tấn / tháng", "metric3Val": "< 5.0%", "metric4Val": "24 - 48 Giờ", "bannerImage": "/assets/images/hero/company_panoramic.webp", "bannerTagEn": "Frozen Produce & Dried Products Processing Plant", "bannerTagVi": "nhà máy sản xuất nông sản cấp đông và sản phẩm sấy", "copyrightEn": "© 2026 Vietcold Chain (VCC). All rights reserved.", "copyrightVi": "© 2026 Vietcold Chain (VCC). Bảo lưu mọi quyền.", "emailExport": "export@vietcoldchain.vn", "facebookUrl": "https://www.facebook.com/vietcoldchain.vn", "hotlineCall": "0963543039", "infraDescEn": "Located at Hai Son Duc Hoa Dong Industrial Cluster (My Hanh Commune, Tay Ninh Province) with direct access to deep-water seaports. VCC offers temperature-controlled storage from -25°C to +15°C, automated WMS warehouse management, and export freeze-drying lines.", "infraDescVi": "Tọa lạc tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh) và kết nối cụm cảng quốc tế Hiệp Phước. Vietcold Chain cung cấp giải pháp lưu trữ dải nhiệt từ -25°C đến +15°C, hệ thống quản lý kho WMS tự động và dây chuyền sấy thăng hoa chân không xuất khẩu.", "shippingFee": 25000, "aboutTitleEn": "About Vietcold Chain (VCC)", "aboutTitleVi": "Về Vietcold Chain (VCC)", "bannerCta1En": "Explore Products", "bannerCta1Vi": "Khám Phá Sản Phẩm", "bannerCta2En": "15,000m² Facility", "bannerCta2Vi": "Hạ Tầng 15.000m²", "bannerDescEn": "Industrial processing hub operating -40°C cryogenic vacuum freeze-drying lines alongside a 15,000m² cold storage facility. Fully certified under FDA, ISO 22000, HACCP, and HALAL.", "bannerDescVi": "Tổ hợp chế biến nông sản bằng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C), kết hợp hệ thống kho lạnh công nghiệp 15.000m² tại Tây Ninh và TP.HCM. Cơ sở sản xuất và sản phẩm đạt tiêu chuẩn chứng nhận FDA, ISO 22000, HACCP và HALAL.", "emailContact": "hello@vietcoldchain.vn", "infraTitleEn": "15,000m² Cold Storage & Closed-Loop Cleanroom Processing", "infraTitleVi": "Hệ Thống Kho Lạnh 15.000m² & Phòng Sạch Chế Biến Khép Kín", "footerAboutEn": "Vietcold Chain specializes in export-standard freeze-dried fruit processing and high-capacity cold chain logistics in Vietnam.", "footerAboutVi": "Vietcold Chain chuyên chế biến nông sản sấy thăng hoa xuất khẩu và cung cấp hạ tầng chuỗi cung ứng lạnh công nghiệp tại Việt Nam.", "aboutStoryP1En": "Vietcold Chain (VCC) utilizes low-temperature (-40°C) vacuum freeze-drying to process tropical produce including Ri6 durian, Cat Chu mango, red dragon fruit, and Cavendish bananas, fully preserving natural cellular integrity, nutrients, and aroma.", "aboutStoryP1Vi": "Vietcold Chain (VCC) ứng dụng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C) để chế biến các loại nông sản nhiệt đới như sầu riêng Ri6, xoài Cát Chu, thanh long ruột đỏ và chuối Cavendish. Phương pháp sấy thăng hoa giúp bảo tồn nguyên vẹn cấu trúc tế bào, hương vị và các hoạt chất sinh học tự nhiên.", "aboutStoryP2En": "Backed by a 15,000m² industrial cold storage facility at Hai Son Duc Hoa Dong Industrial Cluster (My Hanh Commune, Tay Ninh Province), we manage an uninterrupted cold chain: raw produce intake, Class 100k cleanroom prep, rapid freezing, vacuum freeze-drying, and cold warehousing prior to reefer export dispatch.", "aboutStoryP2Vi": "Với hệ thống kho lạnh công nghiệp quy mô 15.000m² tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh), chúng tôi duy trì quy trình khép kín: tiếp nhận nguyên liệu, sơ chế phòng sạch Class 100.000, cấp đông sâu, sấy thăng hoa chân không và bảo quản lạnh trước khi bốc dỡ lên container xuất khẩu.", "addressShortEn": "Hai Son Duc Hoa Dong Cluster, Tay Ninh", "addressShortVi": "Cụm CN Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tây Ninh", "googleMapQuery": "Lô K1-K2-K3 Đường số 10 Cụm Công nghiệp Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tỉnh Tây Ninh", "hotlineLabelEn": "Export Hotline:", "hotlineLabelVi": "Hotline xuất khẩu:", "metric1LabelEn": "Cold storage area (-25°C to +15°C)", "metric1LabelVi": "Diện tích kho lạnh (-25°C đến +15°C)", "metric2LabelEn": "Freeze-drying processing capacity", "metric2LabelVi": "Công suất sấy thăng hoa", "metric3LabelEn": "Standard post-process moisture level", "metric3LabelVi": "Độ ẩm tiêu chuẩn sau sấy", "metric4LabelEn": "B2B RFQ response turnaround", "metric4LabelVi": "Phản hồi báo giá B2B quốc tế", "whatsappNumber": "84963543039", "workingHoursEn": "Monday - Saturday: 08:00 - 17:30 (GMT+7)", "workingHoursVi": "Thứ Hai - Thứ Bảy: 08:00 - 17:30 (GMT+7)", "aboutLocationEn": "Located at Hai Son Duc Hoa Dong Industrial Cluster (My Hanh Commune, Tay Ninh Province), providing direct logistics connectivity to Cat Lai and Hiep Phuoc container ports.", "aboutLocationVi": "Nhà máy và kho lưu trữ tọa lạc tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh), kết nối trực tiếp các tuyến vận tải đến Cảng Cát Lái và cụm Cảng Hiệp Phước.", "aboutSubtitleEn": "Precision Freeze-Drying & Industrial Cold Chain Logistics", "aboutSubtitleVi": "Năng lực Chế biến Nông sản Sấy thăng hoa & Hạ tầng Chuỗi lạnh", "companyAddressEn": "Lot K1-K2-K3, Road 10, Hai Son Duc Hoa Dong Industrial Cluster, My Hanh Commune, Tay Ninh Province, Vietnam", "companyAddressVi": "Lô K1-K2-K3, Đường số 10, Cụm Công nghiệp Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tỉnh Tây Ninh, Việt Nam", "productCategories": [{"id": "frozen", "nameEn": "IQF Frozen Produce", "nameVi": "Nông sản cấp đông (IQF)", "badgeEn": "IQF Frozen -18°C", "badgeVi": "Cấp đông IQF -18°C", "showOnHome": true, "homeSectionTitle": "Frozen Product"}, {"id": "freeze_dried", "nameEn": "Freeze-Dried Products", "nameVi": "Sản phẩm sấy thăng hoa", "badgeEn": "Freeze-Dried -40°C", "badgeVi": "Sấy thăng hoa -40°C", "showOnHome": true, "homeSectionTitle": "Freeze - Dried Product"}, {"id": "cold_chain", "nameEn": "Industrial Cold Storage", "nameVi": "Kho lạnh công nghiệp", "badgeEn": "Cold Chain", "badgeVi": "Dịch vụ kho lạnh", "showOnHome": false, "homeSectionTitle": "Cold Chain Service"}], "bannerTitleLine1En": "Premium Quality", "bannerTitleLine1Vi": "Nông Sản Sấy Thăng Hoa &", "bannerTitleLine2Vi": "Khép Kín", "frozenSectionTitle": "Frozen Product", "productsHeroDescVi": "Nông sản cấp đông IQF và sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C), giữ nguyên dưỡng chất và hương vị tự nhiên.", "productsHeroTitleVi": "Danh Mục Sản Phẩm & Kênh Đặt Hàng Trực Tuyến", "freeShippingThreshold": 200000, "bannerTitleHighlightEn": "Freeze-Dried Produce", "bannerTitleHighlightVi": "Chuỗi Kho Lạnh", "freezeDriedSectionTitle": "Freeze - Dried Product"}	2026-11-21 02:47:39.817
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, email, "passwordHash", name, company, "taxId", phone, country, address, role, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Name: admin_accounts admin_accounts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.admin_accounts
    ADD CONSTRAINT admin_accounts_pkey PRIMARY KEY (id);


--
-- Name: contact_messages contact_messages_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.contact_messages
    ADD CONSTRAINT contact_messages_pkey PRIMARY KEY (id);


--
-- Name: order_items order_items_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_pkey PRIMARY KEY (id);


--
-- Name: orders orders_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: site_settings site_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.site_settings
    ADD CONSTRAINT site_settings_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: admin_accounts_emailIndex_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "admin_accounts_emailIndex_key" ON public.admin_accounts USING btree ("emailIndex");


--
-- Name: orders_orderNumber_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "orders_orderNumber_key" ON public.orders USING btree ("orderNumber");


--
-- Name: products_slug_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX products_slug_key ON public.products USING btree (slug);


--
-- Name: users_email_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email);


--
-- Name: order_items order_items_orderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT "order_items_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES public.orders(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: order_items order_items_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT "order_items_productId_fkey" FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: orders orders_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT "orders_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- PostgreSQL database dump complete
--

\unrestrict sR98qElxN1qa1BfEuGYgSn7pSen2LRF2DzzBhsjHnRzeqLunHQ01ElgyZXqa9MB

