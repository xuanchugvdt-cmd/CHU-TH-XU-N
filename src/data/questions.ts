import { QuestionItem } from '../types';

export const DISCOVERY_QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    badge: 'Đặc điểm 1/6',
    question: 'Hình chóp tam giác đều có bao nhiêu đỉnh?',
    options: [
      '3 đỉnh',
      '4 đỉnh (1 đỉnh chóp và 3 đỉnh ở đáy)',
      '5 đỉnh',
      '6 đỉnh'
    ],
    correctIndex: 1,
    explanation: 'Chính xác! Hình chóp tam giác đều S.ABC có tất cả 4 đỉnh gồm: 1 đỉnh chóp (S) và 3 đỉnh đáy (A, B, C).',
    hint: 'Em hãy quan sát mô hình và đếm đỉnh chóp S ở trên cùng cùng với các góc nhọn ở mặt đáy nhé!',
    highlightTarget: 'vertices'
  },
  {
    id: 2,
    badge: 'Đặc điểm 2/6',
    question: 'Hình chóp tam giác đều có bao nhiêu cạnh?',
    options: [
      '4 cạnh',
      '5 cạnh',
      '6 cạnh (3 cạnh bên và 3 cạnh đáy)',
      '8 cạnh'
    ],
    correctIndex: 2,
    explanation: 'Chính xác! Hình chóp có 6 cạnh: 3 cạnh bên (SA, SB, SC) và 3 cạnh đáy (AB, BC, CA).',
    hint: 'Em hãy đếm các đoạn thẳng nối từ đỉnh S xuống đáy (cạnh bên) và các cạnh viền quanh đáy tam giác (cạnh đáy).',
    highlightTarget: 'edges'
  },
  {
    id: 3,
    badge: 'Đặc điểm 3/6',
    question: 'Hình chóp tam giác đều có bao nhiêu mặt?',
    options: [
      '3 mặt',
      '4 mặt (1 mặt đáy và 3 mặt bên)',
      '5 mặt',
      '6 mặt'
    ],
    correctIndex: 1,
    explanation: 'Chính xác! Hình chóp tam giác đều có 4 mặt gồm 1 mặt phẳng đáy (tam giác ABC) và 3 mặt bên (SAB, SBC, SCA).',
    hint: 'Em hãy xoay mô hình để nhìn thấy mặt đáy nằm ngang bên dưới và các diện tích xung quanh nghiêng lên đỉnh nhé!',
    highlightTarget: 'lateral_faces'
  },
  {
    id: 4,
    badge: 'Đặc điểm 4/6',
    question: 'Các cạnh bên của hình chóp tam giác đều có đặc điểm gì?',
    options: [
      'Độ dài hoàn toàn khác nhau',
      'Độ dài bằng nhau (SA = SB = SC)',
      'Chỉ có 2 cạnh bằng nhau',
      'Cạnh bên luôn bằng cạnh đáy'
    ],
    correctIndex: 1,
    explanation: 'Chính xác! Ba cạnh bên của hình chóp tam giác đều luôn có độ dài bằng nhau: SA = SB = SC.',
    hint: 'Em hãy quan sát 3 đoạn thẳng nối từ đỉnh S tới 3 đỉnh A, B, C ở đáy xem chúng có độ dài cân xứng với nhau không nhé!',
    highlightTarget: 'lateral_edges'
  },
  {
    id: 5,
    badge: 'Đặc điểm 5/6',
    question: 'Mặt đáy của hình chóp tam giác đều là hình gì?',
    options: [
      'Tam giác vuông',
      'Tam giác cân (không đều)',
      'Tam giác đều (3 cạnh bằng nhau, 3 góc bằng 60°)',
      'Hình vuông'
    ],
    correctIndex: 2,
    explanation: 'Chính xác! Mặt đáy của hình chóp tam giác đều là một tam giác đều có 3 cạnh AB = BC = CA và 3 góc bằng 60°.',
    hint: 'Em hãy quan sát phần đáy được tô màu xanh: 3 cạnh đáy có độ dài bằng nhau!',
    highlightTarget: 'base_face'
  },
  {
    id: 6,
    badge: 'Đặc điểm 6/6',
    question: 'Các mặt bên (SAB, SBC, SCA) của hình chóp tam giác đều có đặc điểm gì?',
    options: [
      'Là các tam giác vuông',
      'Là các tam giác cân bằng nhau',
      'Là các tam giác bất kỳ',
      'Là hình chữ nhật'
    ],
    correctIndex: 1,
    explanation: 'Chính xác! Vì SA = SB = SC và AB = BC = CA nên các mặt bên SAB, SBC, SCA là các tam giác cân bằng nhau.',
    hint: 'Mỗi mặt bên tạo bởi 2 cạnh bên bằng nhau và 1 cạnh đáy. Đó là tam giác gì em nhỉ?',
    highlightTarget: 'lateral_faces'
  }
];
