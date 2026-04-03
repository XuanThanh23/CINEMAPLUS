import { Movie, Combo, Room, NewsItem, PromotionItem } from "./types";

export const movies: Movie[] = [
  {
    id: 1,
    title: "Minions: Sự trỗi dậy của Gru",
    desc: "Câu chuyện về quá trình Gru trở thành một siêu ác nhân cùng với sự giúp đỡ của các Minions tinh nghịch. Lần này, họ phải đối mặt với nhóm siêu ác nhân Vicious 6.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/62a9ae5e29c2d166507224.jpeg",
    banner: "https://i.postimg.cc/dVYRmNfJ/Gemini-Generated-Image-e7w3b5e7w3b5e7w3.png",
    trailer: "https://www.youtube.com/watch?v=jc71t4HDGqc",
    price: 90000,
    category: "Hoạt hình",
    rating: 4.8,
    duration: "1h 27m",
    director: "Kyle Balda",
    actors: ["Steve Carell", "Pierre Coffin", "Taraji P. Henson"],
    showtimes: ["08:30", "10:45", "13:00", "15:15", "17:30", "19:45", "22:00"]
  },
  {
    id: 2,
    title: "Kung Fu Panda 4",
    desc: "Sau khi được chọn trở thành Thủ lĩnh tinh thần của Thung lũng Bình Yên, Po cần tìm và huấn luyện một Hiệp sĩ Rồng mới, trong khi đối đầu với một kẻ thù mới là Tắc Kè Hoa.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/65d5858374ab5976753230.jpg",
    banner: "https://i.postimg.cc/43Mmwm3f/Gemini-Generated-Image-fqvfjlfqvfjlfqvf.png",
    trailer: "https://www.youtube.com/watch?v=_inKs4eeHiI",
    price: 95000,
    category: "Hoạt hình",
    rating: 4.7,
    duration: "1h 34m",
    director: "Mike Mitchell",
    actors: ["Jack Black", "Awkwafina", "Viola Davis"],
    showtimes: ["09:15", "11:30", "13:45", "16:00", "18:15", "20:30", "22:45"]
  },
   {
    id: 3,
    title: "Godzilla x Kong: Đế chế mới",
    desc: "Godzilla và Kong phải gạt bỏ mâu thuẫn để cùng nhau đối đầu với một mối đe dọa mới khủng khiếp đang ẩn mình sâu trong lòng Trái Đất.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/65ce319f6f8c1007722460.jpg",
    banner: "https://i.postimg.cc/SQLxYZc7/Gemini-Generated-Image-4d4qfq4d4qfq4d4q.png",
    trailer: "https://www.youtube.com/watch?v=B2Jlyq_Tf3Y",
    price: 110000,
    category: "Hành động",
    rating: 4.6,
    duration: "1h 55m",
    director: "Adam Wingard",
    actors: ["Rebecca Hall", "Brian Tyree Henry", "Dan Stevens"],
    showtimes: ["10:00", "12:45", "15:30", "18:15", "21:00", "23:45"]
  },
  {
    id: 4,
    title: "Exhuma: Quật mộ trùng ma",
    desc: "Một gia đình giàu có ở Los Angeles trải qua một loạt sự kiện siêu nhiên kỳ lạ và mời hai pháp sư trẻ tài năng để cứu đứa con mới chào đời của họ.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/65c1bc1503d8d316006685.png",
    banner: "https://i.postimg.cc/6pPWxFxf/Gemini-Generated-Image-pk8jbipk8jbipk8j.png",
    trailer: "https://www.youtube.com/watch?v=7LH-TIcPqks",
    price: 100000,
    category: "Kinh dị",
    rating: 4.9,
    duration: "2h 14m",
    director: "Jang Jae-hyun",
    actors: ["Choi Min-sik", "Kim Go-eun", "Yoo Hae-jin"],
    showtimes: ["09:00", "12:00", "15:00", "18:00", "21:00", "00:00"]
  },
  {
    id: 5,
    title: "Mai",
    desc: "Câu chuyện về cuộc đời của Mai, một người phụ nữ làm nghề massage, và mối tình đầy trắc trở của cô với Dương, một chàng trai trẻ tuổi hơn.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/659e1b1f0d464380184708.jpeg",
    banner: "https://i.postimg.cc/qqp0GT27/Gemini-Generated-Image-muc9n5muc9n5muc9.png",
    trailer: "https://www.youtube.com/watch?v=EX6clvId19s",
    price: 120000,
    category: "Tâm lý",
    rating: 4.8,
    duration: "2h 11m",
    director: "Trấn Thành",
    actors: ["Phương Anh Đào", "Tuấn Trần", "Hồng Đào"],
    showtimes: ["08:45", "11:45", "14:45", "17:45", "20:45", "23:45"]
  },
   {
    id: 6,
    title: "Đào, Phở và Piano",
    desc: "Lấy bối cảnh cuộc chiến đấu 60 ngày đêm cuối năm 1946, đầu năm 1947 tại Hà Nội, bộ phim khắc họa những người dân thủ đô kiên cường, bất khuất.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/65d414474b3ff830746086.jpg",
    trailer: "https://www.youtube.com/watch?v=OrkpnMV3d3Y",
    price: 80000,
    category: "Lịch sử",
    rating: 4.9,
    duration: "1h 40m",
    director: "Phi Tiến Sơn",
    actors: ["Doãn Quốc Đam", "Thùy Linh", "NSND Trung Hiếu"],
    showtimes: ["10:30", "13:15", "16:00", "18:45", "21:30"]
  },
  {
    id: 7,
    title: "Dune: Hành tinh cát - Phần 2",
    desc: "Paul Atreides hợp lực với Chani và người Fremen trong cuộc chiến trả thù những kẻ đã hủy diệt gia đình mình.",
    poster: "https://cdn.galaxycine.vn/media/2024/2/22/dune-2-500_1708588988385.jpg",
    trailer: "https://www.youtube.com/watch?v=kCO-RO3q7U4",
    price: 130000,
    category: "Khoa học viễn tưởng",
    rating: 4.9,
    duration: "2h 46m",
    director: "Denis Villeneuve",
    actors: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
    showtimes: ["09:30", "13:00", "16:30", "20:00", "23:30"]
  },
  {
    id: 8,
    title: "Spider-Man: Du hành Vũ trụ Nhện",
    desc: "Miles Morales tái xuất trong chương tiếp theo của thương hiệu Spider-Verse từng đoạt giải Oscar.",
    poster: "https://motchillk.bot/storage/hinh-anh/nguoi-nhen-du-hanh-vu-tru-nhen-thumb.jpg",
    trailer: "https://www.youtube.com/watch?v=sfcT1ahmJ2U",
    price: 90000,
    category: "Hoạt hình",
    rating: 4.9,
    duration: "2h 20m",
    director: "Joaquim Dos Santos",
    actors: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac"],
    showtimes: ["11:00", "14:15", "17:30", "20:45", "00:00"]
  },
  {
    id: 9,
    title: "Thanh Gươm Diệt Quỷ",
    desc: "Tanjiro và các đồng đội tham gia khóa huấn luyện đặc biệt chuẩn bị cho cuộc chiến cuối cùng chống lại Muzan.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/65b381afb770c554030787.jpg",
    trailer: "https://www.youtube.com/watch?v=rf0hW__Skow",
    price: 85000,
    category: "Hoạt hình",
    rating: 4.8,
    duration: "1h 45m",
    director: "Haruo Sotozaki",
    actors: ["Natsuki Hanae", "Akari Kito", "Hiro Shimono"],
    showtimes: ["08:15", "10:45", "13:15", "15:45", "18:15", "20:45", "23:15"]
  },
  {
    id: 10,
    title: "Vây Hãm: Kẻ Trừng Phạt",
    desc: "Thanh tra Ma Seok-do đối đầu với một tổ chức tội phạm công nghệ cao xuyên quốc gia.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/65fe6c6c18d77685178598.jpg",
    trailer: "https://www.youtube.com/watch?v=r6CCzoj1BYs",
    price: 100000,
    category: "Hành động",
    rating: 4.7,
    duration: "1h 50m",
    director: "Heo Myung-haeng",
    actors: ["Ma Dong-seok", "Kim Mu-yeol", "Park Ji-hwan"],
    showtimes: ["09:45", "12:30", "15:15", "18:00", "20:45", "23:30"]
  },
  {
    id: 11,
    title: "Mèo Mập Mang 10 Vạn Câu Hỏi",
    desc: "Hành trình khám phá thế giới đầy thú vị và hài hước của chú mèo mập thông thái.",
    poster: "https://touchcinema.com/uploads/slider-app/1200wx1800h-1-1712463702-poster.jpg",
    trailer: "https://www.youtube.com/watch?v=XiLH95J4_-Q",
    price: 70000,
    category: "Hoạt hình",
    rating: 4.5,
    duration: "1h 30m",
    director: "Gary Wang",
    actors: ["N/A"],
    showtimes: ["10:15", "12:45", "15:15", "17:45", "20:15", "22:45"]
  },
  {
    id: 12,
    title: "Vầng Trăng Máu",
    desc: "Một vụ án mạng bí ẩn xảy ra tại một ngôi làng hẻo lánh vào đêm trăng máu.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/6502c9c0a0aa3921207269.jpeg",
    trailer: "https://www.youtube.com/watch?v=c_iA5FnHzJc",
    price: 90000,
    category: "Kinh dị",
    rating: 4.6,
    duration: "2h 05m",
    director: "Martin Scorsese",
    actors: ["Leonardo DiCaprio", "Robert De Niro", "Lily Gladstone"],
    showtimes: ["08:00", "11:00", "14:00", "17:00", "20:00", "23:00"]
  },
  {
    id: 13,
    title: "Kẻ Kiến Tạo",
    desc: "Trong tương lai, con người phải chiến đấu chống lại trí tuệ nhân tạo để giành quyền sinh tồn.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/6507ef2d8a0dd078319665.jpeg",
    trailer: "https://www.youtube.com/watch?v=XMvMTmDYtyE",
    price: 110000,
    category: "Khoa học viễn tưởng",
    rating: 4.7,
    duration: "2h 13m",
    director: "Gareth Edwards",
    actors: ["John David Washington", "Gemma Chan", "Ken Watanabe"],
    showtimes: ["09:30", "12:30", "15:30", "18:30", "21:30", "00:30"]
  },
  {
    id: 14,
    title: "Vòng Vây Cá Mập",
    desc: "Một nhóm bạn bị mắc kẹt giữa đại dương và phải đối mặt với bầy cá mập hung tợn.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/65a6454bd61eb801979325.jpeg",
    trailer: "https://www.youtube.com/watch?v=Csm-d-T7FSk",
    price: 85000,
    category: "Hành động",
    rating: 4.4,
    duration: "1h 35m",
    director: "Hayley Easton Street",
    actors: ["Hiftu Quasem", "Natalie Mitson", "Nicole Rieko Pedro"],
    showtimes: ["11:45", "14:15", "16:45", "19:15", "21:45", "00:15"]
  },
  {
    id: 15,
    title: "Lật Mặt 7: Một Điều Ước",
    desc: "Câu chuyện cảm động về tình cảm gia đình và những hy sinh thầm lặng của người mẹ.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/660b774560316468299715.jpg",
    trailer: "https://www.youtube.com/watch?v=d1ZHdosjNX8",
    price: 100000,
    category: "Tâm lý",
    rating: 4.9,
    duration: "2h 18m",
    director: "Lý Hải",
    actors: ["Thanh Hiền", "Trương Minh Cường", "Đinh Y Nhung"],
    showtimes: ["08:30", "11:30", "14:30", "17:30", "20:30", "23:30"]
  },
  {
    id: 16,
    title: "Deadpool & Wolverine",
    desc: "Wolverine đang hồi phục sau vết thương thì anh tình cờ gặp Deadpool vui vẻ. Họ hợp lực để đánh bại một kẻ thù chung.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/66a31dd941628497036893.jpg",
    trailer: "https://www.youtube.com/watch?v=Idh8n5XuYIA",
    price: 110000,
    category: "Hành động",
    rating: 4.8,
    duration: "2h 07m",
    director: "Shawn Levy",
    actors: ["Ryan Reynolds", "Hugh Jackman", "Emma Corrin"],
    showtimes: ["10:00", "13:00", "16:00", "19:00", "22:00", "01:00"]
  },
  {
    id: 17,
    title: "Inside Out 2",
    desc: "Theo chân Riley, giờ đã là một thiếu niên, khi cô gặp phải những cảm xúc mới.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/66387f7854ea1842366306.png",
    trailer: "https://www.youtube.com/watch?v=LEjhY15eCx0",
    price: 95000,
    category: "Hoạt hình",
    rating: 4.9,
    duration: "1h 36m",
    director: "Kelsey Mann",
    actors: ["Amy Poehler", "Maya Hawke", "Kensington Tallman"],
    showtimes: ["09:00", "11:30", "14:00", "16:30", "19:00", "21:30", "00:00"]
  },
  {
    id: 18,
    title: "Despicable Me 4",
    desc: "Gru, Lucy, Margo, Edith và Agnes chào đón một thành viên mới trong gia đình, Gru Jr., người có ý định hành hạ cha mình.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/66667a07e5114575607897.jpg",
    trailer: "https://www.youtube.com/watch?v=qQlr9-rF32A",
    price: 90000,
    category: "Hoạt hình",
    rating: 4.7,
    duration: "1h 34m",
    director: "Chris Renaud",
    actors: ["Steve Carell", "Kristen Wiig", "Will Ferrell"]
  },
  {
    id: 19,
    title: "Twisters",
    desc: "Một bản cập nhật cho bộ phim năm 1996 'Twister', tập trung vào một cặp thợ săn bão mạo hiểm mạng sống của họ để thử nghiệm một hệ thống cảnh báo thời tiết thử nghiệm.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/668b50dbaaa8c709909761.jpg",
    trailer: "https://www.youtube.com/watch?v=wdok0rZdmx4",
    price: 100000,
    category: "Hành động",
    rating: 4.5,
    duration: "2h 02m",
    director: "Lee Isaac Chung",
    actors: ["Daisy Edgar-Jones", "Glen Powell", "Anthony Ramos"],
    showtimes: ["08:15", "11:15", "14:15", "17:15", "20:15", "23:15"]
  },
  {
    id: 20,
    title: "A Quiet Place: Day One",
    desc: "Trải nghiệm ngày thế giới im lặng trong chương tiếp theo của vũ trụ Vùng đất câm lặng.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/664eeb5faec58867689749.jpg",
    trailer: "https://www.youtube.com/watch?v=YPY7J-flzE8",
    price: 105000,
    category: "Kinh dị",
    rating: 4.6,
    duration: "1h 40m",
    director: "Michael Sarnoski",
    actors: ["Lupita Nyong'o", "Joseph Quinn", "Alex Wolff"],
    showtimes: ["09:45", "12:15", "14:45", "17:15", "19:45", "22:15"]
  },
  {
    id: 21,
    title: "Bad Boys: Ride or Die",
    desc: "Mùa hè này, những chàng trai hư được yêu thích nhất thế giới đã trở lại với sự kết hợp mang tính biểu tượng giữa hành động nghẹt thở và hài hước thái quá.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/6618f02412986035795571.jpeg",
    trailer: "https://www.youtube.com/watch?v=ZTQyMmz-cQE",
    price: 110000,
    category: "Hành động",
    rating: 4.7,
    duration: "1h 55m",
    director: "Adil El Arbi, Bilall Fallah",
    actors: ["Will Smith", "Martin Lawrence", "Vanessa Hudgens"],
    showtimes: ["11:15", "14:00", "16:45", "19:30", "22:15", "01:00"]
  },
  {
    id: 22,
    title: "Kingdom of the Planet of the Apes",
    desc: "Nhiều năm sau triều đại của Caesar, một chú khỉ trẻ dấn thân vào một cuộc hành trình sẽ khiến chú phải đặt câu hỏi về tất cả những gì chú đã được dạy về quá khứ.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/661e4f0048722671440931.jpg",
    trailer: "https://www.youtube.com/watch?v=XtFI7SNtVpY",
    price: 115000,
    category: "Khoa học viễn tưởng",
    rating: 4.6,
    duration: "2h 25m",
    director: "Wes Ball",
    actors: ["Owen Teague", "Freya Allan", "Kevin Durand"],
    showtimes: ["08:45", "12:00", "15:15", "18:30", "21:45", "01:00"]
  },
  {
    id: 23,
    title: "The Fall Guy",
    desc: "Một diễn viên đóng thế đã giải nghệ phải quay lại làm việc khi ngôi sao của một bộ phim kinh phí lớn mất tích.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/659f67b173a04690600442.jpeg",
    trailer: "https://www.youtube.com/watch?v=j7jPnwVGdZ8",
    price: 100000,
    category: "Hành động",
    rating: 4.5,
    duration: "2h 06m",
    director: "David Leitch",
    actors: ["Ryan Gosling", "Emily Blunt", "Aaron Taylor-Johnson"],
    showtimes: ["10:30", "13:30", "16:30", "19:30", "22:30", "01:30"]
  },
  {
    id: 24,
    title: "Borderlands",
    desc: "Lilith, một thợ săn tiền thưởng khét tiếng với quá khứ bí ẩn, miễn cưỡng quay trở lại hành tinh quê hương của mình.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/6698911a5f5be045010928.jpg",
    trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    price: 110000,
    category: "Hành động",
    rating: 4.2,
    duration: "1h 42m",
    director: "Eli Roth",
    actors: ["Cate Blanchett", "Kevin Hart", "Jack Black"],
    releaseDate: "09/08/2026"
  },
  {
    id: 25,
    title: "Alien: Romulus",
    desc: "Trong khi lục soát các tầng sâu của một trạm vũ trụ bỏ hoang, một nhóm những người dọn rác không gian trẻ tuổi phải đối mặt với dạng sống đáng sợ nhất trong vũ trụ.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/66ab461db9c63013081933.jpg",
    trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    price: 115000,
    category: "Khoa học viễn tưởng",
    rating: 4.7,
    duration: "1h 59m",
    director: "Fede Álvarez",
    actors: ["Cailee Spaeny", "David Jonsson", "Archie Renaux"],
    releaseDate: "16/08/2026"
  },
  {
    id: 26,
    title: "Speak No Evil",
    desc: "Một gia đình người Mỹ được mời dành cả cuối tuần tại điền trang nông thôn bình dị của một gia đình người Anh quyến rũ mà họ đã kết bạn trong kỳ nghỉ.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/66dfd66209fde529524785.jpg",
    trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    price: 100000,
    category: "Kinh dị",
    rating: 4.6,
    duration: "1h 50m",
    director: "James Watkins",
    actors: ["James McAvoy", "Mackenzie Davis", "Scoot McNairy"],
    releaseDate: "13/09/2026"
  },
  {
    id: 27,
    title: "Transformers One",
    desc: "Câu chuyện về nguồn gốc chưa từng được kể của Optimus Prime và Megatron.",
    poster: "https://cdn.moveek.com/storage/media/cache/tall/663458008cfa2269960147.jpg",
    trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    price: 95000,
    category: "Hoạt hình",
    rating: 4.8,
    duration: "1h 44m",
    director: "Josh Cooley",
    actors: ["Chris Hemsworth", "Brian Tyree Henry", "Scarlett Johansson"],
    releaseDate: "20/09/2026"
  },
];

export const news: NewsItem[] = [
  {
    id: 1,
    title: "CINEMA PLUS chính thức ra mắt diện mạo mới cực chất",
    date: "26/03/2026",
    author: "CINEMA PLUS",
    image: "https://i.postimg.cc/CxzLRwhp/401dc160-7e78-4d77-a8f0-fb93c5d52821.jpg",
    desc: "Rạp chiếu phim hàng đầu tại Hà Nội vừa công bố bộ nhận diện thương hiệu mới, hứa hẹn mang đến những trải nghiệm điện ảnh đỉnh cao.",
    content: `
      <div class="space-y-6">
        <p>Chào mừng bạn đến với kỷ nguyên mới của điện ảnh tại CINEMA PLUS! Sau nhiều tháng ấp ủ và chuẩn bị, chúng tôi vô cùng tự hào được giới thiệu diện mạo hoàn toàn mới, phản ánh cam kết không ngừng nghỉ của chúng tôi trong việc mang đến những trải nghiệm giải trí tuyệt vời nhất cho khán giả tại Hà Nội.</p>
        
        <section>
          <h3 class="text-xl font-bold text-primary mb-3">Tầm nhìn và Sứ mệnh mới</h3>
          <p>Với bộ nhận diện thương hiệu mới, CINEMA PLUS không chỉ dừng lại ở việc là một rạp chiếu phim đơn thuần. Chúng tôi hướng tới việc trở thành một không gian văn hóa, nơi kết nối những tâm hồn yêu điện ảnh. Logo mới với thiết kế hiện đại, năng động tượng trưng cho sự chuyển động không ngừng của thế giới điện ảnh và sự đổi mới sáng tạo của chúng tôi.</p>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">Nâng cấp cơ sở vật chất</h3>
          <p>Song song với việc thay đổi diện mạo, CINEMA PLUS cũng đang tiến hành nâng cấp toàn diện hệ thống phòng chiếu tại Hà Nội. Khán giả sẽ được tận hưởng:</p>
          <ul class="list-disc pl-5 space-y-2 mt-2">
            <li>Hệ thống âm thanh Dolby Atmos 360 độ sống động đến từng chi tiết.</li>
            <li>Màn hình IMAX thế hệ mới với độ phân giải cực cao và độ tương phản tuyệt đối.</li>
            <li>Ghế ngồi Premium Recliner bọc da cao cấp, có thể điều chỉnh độ nghiêng linh hoạt.</li>
            <li>Không gian sảnh chờ sang trọng, tích hợp các khu vực check-in "sống ảo" cực chất.</li>
          </ul>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">Dịch vụ khách hàng tận tâm</h3>
          <p>Tại CINEMA PLUS, chúng tôi tin rằng mỗi khách hàng đều xứng đáng được đối xử như một ngôi sao. Đội ngũ nhân viên của chúng tôi đã được đào tạo bài bản để mang đến sự phục vụ chuyên nghiệp, thân thiện và chu đáo nhất. Từ khâu đặt vé trực tuyến dễ dàng đến việc phục vụ bắp nước tại chỗ, mọi chi tiết đều được chăm chút kỹ lưỡng.</p>
          <p class="mt-2">Hãy đến và khám phá diện mạo mới của CINEMA PLUS ngay hôm nay để nhận những phần quà hấp dẫn và tận hưởng những bộ phim bom tấn trong một không gian đẳng cấp!</p>
        </section>
      </div>
    `
  },
  {
    id: 2,
    title: "Điều khoản sử dụng dịch vụ tại CINEMA PLUS",
    date: "26/03/2026",
    author: "CINEMA PLUS",
    image: "https://i.postimg.cc/8CWQkVKF/Gemini-Generated-Image-q16tdpq16tdpq16t.png",
    desc: "Các quy định và hướng dẫn dành cho khách hàng khi sử dụng dịch vụ tại hệ thống rạp CINEMA PLUS.",
    content: `
      <div class="space-y-6">
        <p>Để đảm bảo quyền lợi của khách hàng và duy trì môi trường xem phim chuyên nghiệp, CINEMA PLUS xin thông báo các điều khoản sử dụng dịch vụ như sau. Việc bạn truy cập website hoặc mua vé tại rạp đồng nghĩa với việc bạn chấp nhận các điều khoản này.</p>
        
        <section>
          <h3 class="text-xl font-bold text-primary mb-3">1. Quy định về vé và suất chiếu</h3>
          <p>Vé đã mua vui lòng kiểm tra kỹ thông tin về phim, suất chiếu, phòng chiếu và vị trí ghế ngồi. CINEMA PLUS chỉ hỗ trợ đổi/trả vé theo chính sách hoàn vé được niêm yết công khai. Trẻ em dưới 13 tuổi khi xem phim cần có người lớn đi kèm đối với các phim có phân loại độ tuổi phù hợp.</p>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">2. Nội quy phòng chiếu</h3>
          <p>Để tạo môi trường xem phim văn minh, khách hàng vui lòng tuân thủ các quy định sau:</p>
          <ul class="list-disc pl-5 space-y-2 mt-2">
            <li>Không mang thức ăn, đồ uống từ bên ngoài vào rạp.</li>
            <li>Không sử dụng điện thoại, thiết bị ghi hình trong phòng chiếu. Mọi hành vi quay trộm phim là vi phạm pháp luật và sẽ bị xử lý nghiêm.</li>
            <li>Giữ trật tự, không gây ồn ào ảnh hưởng đến người xung quanh.</li>
            <li>Tuân thủ hướng dẫn của nhân viên rạp trong các trường hợp khẩn cấp.</li>
          </ul>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">3. Sở hữu trí tuệ</h3>
          <p>Toàn bộ nội dung trên website bao gồm văn bản, hình ảnh, logo, video đều thuộc sở hữu của CINEMA PLUS hoặc các đối tác cấp phép. Bạn không được phép sao chép, phân phối hoặc sử dụng cho mục đích thương mại khi chưa có sự đồng ý bằng văn bản từ chúng tôi.</p>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">4. Thay đổi điều khoản</h3>
          <p>CINEMA PLUS có quyền thay đổi, bổ sung các điều khoản này bất kỳ lúc nào mà không cần thông báo trước. Các thay đổi sẽ có hiệu lực ngay khi được đăng tải trên website. Việc bạn tiếp tục sử dụng dịch vụ đồng nghĩa với việc bạn chấp nhận các thay đổi đó.</p>
        </section>
      </div>
    `
  },
  {
    id: 3,
    title: "Chính sách bảo mật thông tin khách hàng",
    date: "26/03/2026",
    author: "CINEMA PLUS",
    image: "https://i.postimg.cc/MKXLKSXR/Gemini-Generated-Image-q1ahajq1ahajq1ah.png",
    desc: "Cam kết bảo vệ thông tin cá nhân của khách hàng tại CINEMA PLUS.",
    content: `
      <div class="space-y-6">
        <p>CINEMA PLUS hiểu rằng sự riêng tư của bạn là vô cùng quan trọng. Chính sách bảo mật này giải thích cách chúng tôi thu thập, sử dụng và bảo vệ thông tin cá nhân của bạn khi bạn sử dụng dịch vụ của chúng tôi.</p>
        
        <section>
          <h3 class="text-xl font-bold text-primary mb-3">1. Thu thập thông tin</h3>
          <p>Chúng tôi thu thập thông tin khi bạn đăng ký tài khoản, đặt vé trực tuyến, tham gia các chương trình khách hàng thân thiết hoặc đăng ký nhận bản tin. Thông tin bao gồm: Họ tên, địa chỉ email, số điện thoại, ngày sinh và lịch sử giao dịch. Chúng tôi cũng có thể thu thập thông tin về thiết bị và cách bạn tương tác với website của chúng tôi thông qua cookies.</p>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">2. Sử dụng thông tin</h3>
          <p>Thông tin của bạn được sử dụng cho các mục đích chính đáng sau:</p>
          <ul class="list-disc pl-5 space-y-2 mt-2">
            <li>Xử lý đơn hàng, gửi mã vé điện tử và xác nhận giao dịch.</li>
            <li>Cung cấp dịch vụ hỗ trợ khách hàng và giải quyết các khiếu nại, thắc mắc.</li>
            <li>Gửi thông báo về các bộ phim mới, lịch chiếu và các chương trình khuyến mãi đặc biệt (chỉ khi bạn đồng ý nhận tin).</li>
            <li>Nghiên cứu thị trường và phân tích dữ liệu để cải thiện chất lượng dịch vụ và cá nhân hóa trải nghiệm người dùng.</li>
          </ul>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">3. Bảo mật dữ liệu</h3>
          <p>Chúng tôi áp dụng các biện pháp kỹ thuật và tổ chức tiên tiến để bảo vệ dữ liệu của bạn khỏi việc truy cập, thay đổi, tiết lộ hoặc hủy hoại trái phép. Các giao dịch thanh toán trực tuyến được thực hiện qua các cổng thanh toán uy tín, đã được mã hóa theo tiêu chuẩn bảo mật quốc tế (SSL/TLS).</p>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">4. Chia sẻ thông tin với bên thứ ba</h3>
          <p>CINEMA PLUS cam kết không bán, cho thuê hoặc trao đổi thông tin cá nhân của bạn cho bên thứ ba vì mục đích thương mại. Chúng tôi chỉ chia sẻ thông tin với các đối tác cung cấp dịch vụ (như đơn vị vận chuyển, cổng thanh toán) trong phạm vi cần thiết để hoàn thành giao dịch hoặc theo yêu cầu của pháp luật.</p>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">5. Quyền của bạn</h3>
          <p>Bạn có quyền truy cập, cập nhật hoặc yêu cầu xóa thông tin cá nhân của mình bất kỳ lúc nào thông qua trang quản lý tài khoản cá nhân. Bạn cũng có thể yêu cầu ngừng nhận các thông tin quảng cáo từ chúng tôi bằng cách làm theo hướng dẫn trong email hoặc liên hệ trực tiếp với bộ phận chăm sóc khách hàng.</p>
        </section>
      </div>
    `
  },
  {
    id: 4,
    title: "Chính sách hoàn vé và hủy giao dịch",
    date: "26/03/2026",
    author: "CINEMA PLUS",
    image: "https://i.postimg.cc/PqSCDCmL/Gemini-Generated-Image-ob2cemob2cemob2c.png",
    desc: "Quy trình và điều kiện để thực hiện hoàn trả vé tại CINEMA PLUS.",
    content: `
      <div class="space-y-6">
        <p>Nhằm đảm bảo sự linh hoạt và quyền lợi tối đa cho khách hàng, CINEMA PLUS áp dụng chính sách hoàn vé và hủy giao dịch với các điều kiện cụ thể như sau. Vui lòng đọc kỹ để biết thêm chi tiết.</p>
        
        <section>
          <h3 class="text-xl font-bold text-primary mb-3">1. Điều kiện hoàn trả vé</h3>
          <p>Khách hàng có thể yêu cầu hoàn trả vé hoặc đổi suất chiếu nếu đáp ứng các điều kiện sau:</p>
          <ul class="list-disc pl-5 space-y-2 mt-2">
            <li>Yêu cầu được thực hiện ít nhất 60 phút trước giờ chiếu phim dự kiến.</li>
            <li>Vé chưa được sử dụng để vào phòng chiếu.</li>
            <li>Đối với vé mua trực tuyến, giao dịch phải được xác nhận thành công trên hệ thống.</li>
          </ul>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">2. Quy trình thực hiện</h3>
          <p>Để thực hiện hoàn trả, khách hàng có thể:</p>
          <ul class="list-disc pl-5 space-y-2 mt-2">
            <li>Đến trực tiếp quầy vé tại rạp đã đặt vé để được nhân viên hỗ trợ.</li>
            <li>Liên hệ hotline chăm sóc khách hàng 1900 xxxx để được hướng dẫn quy trình hoàn trả trực tuyến (áp dụng cho vé mua qua website/app).</li>
          </ul>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">3. Phí hoàn trả và thời gian nhận tiền</h3>
          <p>Mọi giao dịch hoàn trả vé sẽ chịu mức phí dịch vụ là 10% giá trị vé. Số tiền còn lại sẽ được hoàn trả vào tài khoản ngân hàng hoặc ví điện tử mà khách hàng đã sử dụng để thanh toán trong vòng 3-5 ngày làm việc tùy theo quy định của ngân hàng.</p>
        </section>
      </div>
    `
  },
  {
    id: 5,
    title: "Câu hỏi thường gặp (FAQ) - Giải đáp thắc mắc khách hàng",
    date: "30/03/2026",
    author: "CINEMA PLUS",
    image: "https://i.postimg.cc/6Qtn3vCt/Gemini-Generated-Image-dz8k8pdz8k8pdz8k.png",
    desc: "Tổng hợp các câu hỏi thường gặp và giải đáp thắc mắc của khách hàng khi sử dụng dịch vụ tại CINEMA PLUS.",
    content: `
      <div class="space-y-6">
        <p>Chào mừng bạn đến với trang Giải đáp thắc mắc của CINEMA PLUS. Dưới đây là tổng hợp các câu hỏi mà khách hàng thường quan tâm nhất khi trải nghiệm dịch vụ tại hệ thống rạp của chúng tôi.</p>
        
        <section>
          <h3 class="text-xl font-bold text-primary mb-3">1. Làm thế nào để đặt vé trực tuyến?</h3>
          <p>Bạn có thể đặt vé trực tuyến vô cùng dễ dàng qua website hoặc ứng dụng di động của CINEMA PLUS:</p>
          <ul class="list-disc pl-5 space-y-2 mt-2">
            <li>Bước 1: Chọn phim bạn muốn xem tại trang chủ.</li>
            <li>Bước 2: Chọn suất chiếu và rạp phù hợp.</li>
            <li>Bước 3: Chọn vị trí ghế ngồi yêu thích.</li>
            <li>Bước 4: Chọn thêm combo bắp nước (nếu có).</li>
            <li>Bước 5: Tiến hành thanh toán qua thẻ ngân hàng hoặc ví điện tử.</li>
            <li>Bước 6: Nhận mã vé điện tử qua email hoặc mục "Vé của tôi" trong ứng dụng.</li>
          </ul>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">2. Tôi có thể hoàn trả hoặc đổi vé đã mua không?</h3>
          <p>Có, CINEMA PLUS hỗ trợ hoàn trả hoặc đổi suất chiếu nếu yêu cầu được thực hiện ít nhất 60 phút trước giờ chiếu phim. Vui lòng tham khảo chi tiết tại mục "Chính sách hoàn vé" để biết thêm về quy trình và phí dịch vụ.</p>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">3. Quy định về độ tuổi xem phim như thế nào?</h3>
          <p>Chúng tôi tuân thủ nghiêm ngặt quy định phân loại phim của Cục Điện ảnh:</p>
          <ul class="list-disc pl-5 space-y-2 mt-2">
            <li><strong>P:</strong> Phổ biến rộng rãi cho mọi đối tượng.</li>
            <li><strong>K:</strong> Phim được phổ biến đến người xem dưới 13 tuổi với điều kiện xem cùng cha, mẹ hoặc người giám hộ.</li>
            <li><strong>T13:</strong> Phim phổ biến đến người xem từ đủ 13 tuổi trở lên.</li>
            <li><strong>T16:</strong> Phim phổ biến đến người xem từ đủ 16 tuổi trở lên.</li>
            <li><strong>T18:</strong> Phim phổ biến đến người xem từ đủ 18 tuổi trở lên.</li>
          </ul>
          <p class="mt-2">Khách hàng vui lòng mang theo giấy tờ tùy thân (CCCD, thẻ học sinh/sinh viên) để nhân viên kiểm tra khi cần thiết.</p>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">4. Tôi có được mang thức ăn bên ngoài vào rạp không?</h3>
          <p>Để đảm bảo vệ sinh và không gian xem phim văn minh, CINEMA PLUS không cho phép mang thức ăn và đồ uống từ bên ngoài vào phòng chiếu. Bạn có thể mua các loại bắp nước đa dạng và thơm ngon tại quầy Concessions của rạp.</p>
        </section>

        <section>
          <h3 class="text-xl font-bold text-primary mb-3">5. Làm thế nào để đăng ký thành viên?</h3>
          <p>Bạn có thể đăng ký thành viên miễn phí ngay trên website hoặc ứng dụng di động. Sau khi đăng ký, bạn sẽ được tích điểm cho mỗi giao dịch, nhận quà tặng sinh nhật và tham gia các chương trình ưu đãi độc quyền dành riêng cho thành viên.</p>
        </section>

        <p class="mt-6 italic text-gray-400">Nếu bạn còn thắc mắc nào khác, vui lòng liên hệ hotline 1900 xxxx hoặc gửi email về địa chỉ support@cinemaplus.vn để được hỗ trợ nhanh nhất!</p>
      </div>
    `
  }
];

export const rooms: Room[] = [
  {
    id: "room-std",
    name: "Phòng Thường",
    type: "standard",
    description: "Trải nghiệm điện ảnh tiêu chuẩn với ghế ngồi thoải mái, âm thanh vòm sống động.",
    basePrice: 95000,
    features: ["Ghế tiêu chuẩn", "Âm thanh 7.1", "Màn hình 2K"]
  },
  {
    id: "room-gold",
    name: "Phòng Gold Class",
    type: "gold",
    description: "Đẳng cấp thượng lưu với ghế massage cao cấp, không gian rộng rãi, phục vụ tại chỗ.",
    basePrice: 250000,
    features: ["Ghế Massage VIP", "Nằm ngả 160 độ", "Phục vụ tại chỗ", "Gối & Chăn"]
  }
];

export const promoCodes = [
  { code: "CINEMA10", discount: 0.1 },
  { code: "NEWUSER", discount: 0.2 },
  { code: "HOTMOVIE", discount: 0.15 }
];

export const combos: Combo[] = [
  {
    id: 1,
    name: "Combo 1 Bỏng + 1 Nước",
    desc: "1 Bỏng ngô (vị ngọt/mặn) + 1 Nước ngọt (Pepsi/7Up/Mirinda)",
    price: 85000,
    image: "https://images.unsplash.com/photo-1572177191856-3cde618dee1f?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Combo 1 Bỏng + 2 Nước",
    desc: "1 Bỏng ngô lớn + 2 Nước ngọt tùy chọn",
    price: 115000,
    image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=400&auto=format&fit=crop"
  }
];


export const promotions: PromotionItem[] = [
  {
    id: 1,
    title: "Thứ Hai Vui Vẻ - Đồng giá 50k tại Hà Nội",
    date: "Áp dụng mỗi Thứ Hai hàng tuần",
    image: "https://i.postimg.cc/Hxs7vfwF/Gemini-Generated-Image-b7nk2fb7nk2fb7nk.png",
    desc: "Tận hưởng những bộ phim bom tấn với mức giá cực kỳ ưu đãi chỉ 50,000đ cho tất cả các suất chiếu vào ngày Thứ Hai.",
    content: `
      <p>Chương trình "Thứ Hai Vui Vẻ" là món quà đặc biệt mà CINEMA PLUS dành tặng cho tất cả các tín đồ điện ảnh. Giờ đây, bạn có thể thoải mái thưởng thức những bộ phim mới nhất mà không cần lo lắng về giá vé.</p>
      <h3>Chi tiết chương trình:</h3>
      <ul>
        <li><strong>Giá vé:</strong> Đồng giá 50,000đ cho vé 2D.</li>
        <li><strong>Thời gian:</strong> Tất cả các suất chiếu trong ngày Thứ Hai hàng tuần.</li>
        <li><strong>Đối tượng:</strong> Tất cả khách hàng mua vé trực tiếp tại quầy hoặc đặt vé trực tuyến.</li>
      </ul>
      <p>Lưu ý: Chương trình không áp dụng đồng thời với các ưu đãi khác và không áp dụng cho các suất chiếu đặc biệt hoặc phòng chiếu VIP.</p>
      <p>Hãy lên lịch ngay cho Thứ Hai tới để cùng bạn bè và người thân tận hưởng không gian điện ảnh đẳng cấp tại CINEMA PLUS!</p>
    `
  },
  {
    id: 2,
    title: "Combo Bắp Nước Siêu Tiết Kiệm",
    date: "Hạn dùng: 31/12/2026",
    image: "https://i.postimg.cc/yN6d70DV/60f6ebfd-aad2-490c-ab73-406fb24a9647.jpg",
    desc: "Mua combo bắp nước lớn với giá chỉ bằng combo nhỏ khi đặt vé trực tuyến qua ứng dụng CINEMA PLUS.",
    content: `
      <p>Xem phim thì không thể thiếu bắp nước! CINEMA PLUS mang đến ưu đãi "Combo Siêu Tiết Kiệm" dành riêng cho khách hàng đặt vé qua website hoặc ứng dụng di động.</p>
      <h3>Ưu đãi hấp dẫn:</h3>
      <p>Khi bạn đặt vé trực tuyến, bạn sẽ được nâng cấp size combo bắp nước hoàn toàn miễn phí. Cụ thể:</p>
      <ul>
        <li>Mua Combo Nhỏ -> Nâng cấp lên Combo Vừa.</li>
        <li>Mua Combo Vừa -> Nâng cấp lên Combo Lớn.</li>
      </ul>
      <p>Chương trình giúp bạn tiết kiệm đến 30% so với giá mua trực tiếp tại quầy. Đừng quên chọn thêm combo yêu thích khi thanh toán vé để nhận ưu đãi này nhé!</p>
    `
  },
  {
    id: 3,
    title: "Ưu Đãi Thành Viên Mới - Tặng ngay 1 vé miễn phí",
    date: "Dành cho khách hàng đăng ký mới",
    image: "https://i.postimg.cc/CMGWsXPx/00766d91-4cf8-41c5-8e0b-1264d5f4787e.jpg",
    desc: "Đăng ký thành viên CINEMA PLUS ngay hôm nay để nhận được 1 vé xem phim miễn phí và tích lũy điểm thưởng cho các lần xem tiếp theo.",
    content: `
      <p>Chào mừng bạn đến với gia đình CINEMA PLUS! Chúng tôi luôn trân trọng những khách hàng mới và mong muốn mang đến cho bạn những trải nghiệm tuyệt vời nhất ngay từ lần đầu tiên.</p>
      <h3>Cách thức nhận quà:</h3>
      <ol>
        <li>Tải ứng dụng CINEMA PLUS hoặc truy cập website.</li>
        <li>Đăng ký tài khoản thành viên mới với thông tin chính xác.</li>
        <li>Xác thực email/số điện thoại.</li>
        <li>Voucher vé miễn phí sẽ được gửi trực tiếp vào mục "Quà tặng của tôi" trong tài khoản của bạn.</li>
      </ol>
      <p>Ngoài vé miễn phí, thành viên CINEMA PLUS còn được hưởng nhiều đặc quyền như: tích điểm đổi quà, ưu đãi sinh nhật, và ưu tiên đặt vé các suất chiếu sớm.</p>
    `
  },
  {
    id: 4,
    title: "Giảm 20% Cho Học Sinh, Sinh Viên",
    date: "Áp dụng từ Thứ Hai đến Thứ Sáu",
    image: "https://i.postimg.cc/c1kf245w/Gemini-Generated-Image-yoczapyoczapyocz.png",
    desc: "Chỉ cần xuất trình thẻ học sinh, sinh viên khi mua vé tại quầy để được giảm ngay 20% giá vé cho tất cả các suất chiếu.",
    content: `
      <p>CINEMA PLUS luôn đồng hành cùng các bạn học sinh, sinh viên trong những giờ phút giải trí sau những giờ học căng thẳng. Với chương trình ưu đãi học đường, giá vé không còn là rào cản!</p>
      <h3>Nội dung ưu đãi:</h3>
      <ul>
        <li><strong>Mức giảm:</strong> 20% giá vé niêm yết.</li>
        <li><strong>Thời gian:</strong> Từ Thứ Hai đến Thứ Sáu hàng tuần (không áp dụng ngày lễ).</li>
        <li><strong>Điều kiện:</strong> Xuất trình thẻ học sinh, sinh viên chính chủ còn hạn sử dụng.</li>
      </ul>
      <p>Lưu ý: Mỗi thẻ chỉ được áp dụng cho 01 vé mỗi ngày. Hãy rủ ngay hội bạn thân đến CINEMA PLUS để "xả stress" thôi nào!</p>
    `
  }
];
