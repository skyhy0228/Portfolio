---
title: 멀티 노드 GPU 기반 로컬 코딩 LLM 구축
shortTitle: 로컬 코딩 LLM 클러스터
subtitle: Kubernetes와 Ray를 이용한 GPU 클러스터 구축 및 네트워크 병목 검증
category: infrastructure
order: 2
detail: true
period:
  start: '2026-12'
  end: present
status: in-progress
team:
  type: personal
  note: 로컬 연구 인프라 구축 프로젝트
role: 아키텍처 설계, Kubernetes·Ray 구축, NCCL 및 네트워크 병목 진단, 추론 환경 설계
outcome: Kubernetes·Ray GPU 6장 등록 및 통신 벤치마크 완료, LLM 서빙은 진행 예정
summary: RTX 3090 6장을 탑재한 물리 서버 2대에 Kubernetes와 Ray 클러스터를 구성했습니다. 통신 경로별 비교 실험으로 Pod 네트워크 병목 범위를 좁혔으며, 외부 상용 LLM API 없이 사용할 수 있는 로컬 코딩 LLM 서비스를 목표로 개발 중입니다.
problem: 여러 GPU 서버의 자원을 활용하려면 먼저 통신 경로, GPU 간 접근 제약, 운영 안정성을 실제로 검증해야 합니다. 단순히 GPU 수를 늘리는 것만으로 분산 추론 성능을 보장할 수 없습니다.
techStack: [Linux, SSH, CUDA, Kubernetes, kubeadm, containerd, NVIDIA Container Toolkit, NVIDIA Device Plugin, Calico, KubeRay, Ray, NCCL, iperf3, LVM]
highlights:
  - RTX 3090 6장, 물리 GPU 메모리 합계 144GiB의 멀티 노드 GPU 환경에 Kubernetes·Ray 구성
  - 관리망 1GbE와 연산망 10GbE 분리, GPU 등록 및 통신 검증
  - 24회 TCP 교차 검증으로 Pod 경로 병목 범위를 좁히고 25GbE 선제 업그레이드 보류
architecture:
  caption: 현재 구축·검증 범위와 목표 추론 구조
  stages:
    - title: 물리 노드
      items: [Node A RTX 3090 4장, Node B RTX 3090 2장]
      state: completed
    - title: 네트워크 및 Kubernetes
      items: [관리망 1GbE, 연산망 10GbE, Calico VXLAN, containerd·GPU Device Plugin]
      state: completed
    - title: 분산 런타임·검증
      items: [KubeRay·Ray GPU Worker 2대, GPU 6장 등록, 인증 및 NCCL·TCP 측정]
      state: completed
    - title: 3가지 추론 모드
      items: [독립 vLLM 서빙, VRAM·RAM 하이브리드 오프로드, 6GPU 분산 추론 후보]
      state: planned
    - title: 사용자 및 운영
      items: [LiteLLM 게이트웨이, 코딩 에이전트 연동, 모니터링 및 추가 보안 정책]
      state: planned
  note: 실선의 구축 영역과 점선의 계획 영역을 구분했습니다. Ray의 GPU 등록은 LLM 분산 추론 완료를 의미하지 않습니다.
contribution:
  mine:
    - 하드웨어 및 네트워크 환경 조사와 멀티 노드 클러스터 아키텍처 설계
    - kubeadm, containerd, NVIDIA Container Toolkit·Device Plugin, Calico 기반 Kubernetes 구성
    - KubeRay·Ray GPU Worker 구성, 인증 및 통신 검증
    - CUDA P2P, NCCL AllReduce, iperf3 및 hostNetwork 교차 성능 측정
    - 부팅 환경 복구, LVM 가용 공간 확장, SMART·PCIe 상태 점검, 가중치 체크섬 비교
    - 측정 결과를 바탕으로 장비 확장 여부 판단 및 추론 모드 계획 수립
implementation:
  - title: Kubernetes와 Ray 구축 (완료)
    body: 기존 공용 클러스터에서 환경을 분리하고 Node A의 부팅 실패를 복구한 뒤 GRUB 갱신 및 재부팅을 검증했습니다. kubeadm으로 단일 Control Plane·로컬 etcd 기반 클러스터를 구성하고 containerd, NVIDIA Container Toolkit, Device Plugin을 연동했습니다. KubeRay와 Ray에서 Head의 작업 CPU를 0으로 설정하고 Worker 2대에 GPU 6장을 등록했습니다. 인증을 적용한 Jobs API의 비인증 요청에서 HTTP 401을 확인했습니다.
  - title: 관리망 및 연산망 분리 (완료)
    body: 1GbE 관리 트래픽과 10GbE 연산 트래픽을 분리하고 Calico VXLAN 기반 Pod 데이터 평면의 통신 경로를 구성했습니다. 노드 간 Pod DNS와 양방향 HTTP 통신을 검증했습니다.
  - title: 저장소 및 하드웨어 점검 (완료)
    body: Node A의 루트 LVM을 100GiB에서 200GiB로 온라인 확장하여 ext4 가용 공간 약 40GiB를 134GiB로 확보하고 메타데이터를 백업했습니다. SSD SMART 상태에 대한 모니터링 기준을 수립하고 Node B의 PCIe 연결 상태를 확인했습니다. 기존 로컬 모델(E4B) 가중치의 양 노드 SHA256 일치를 확인했습니다. 이는 모델 추론 성공을 의미하지 않습니다.
technicalDecisions:
  - decision: 25GbE 업그레이드 및 BIOS/ACS 변경을 보류하고 Pod 통신 경로를 추가 분석
    reason: GPU 통신 함수와 NCCL 로그 분석, 호스트 및 Pod 교차 측정 결과를 함께 확인했습니다. 6GPU NCCL 측정에서 물리 10GbE 평균 이용률은 35~39%였고 측정 구간의 cgroup CPU 스로틀링은 0건이었습니다. 평균값으로 순간 포화나 모든 CPU 병목을 배제할 수는 없으므로, 현재 근거로 비용이 발생하는 하드웨어 업그레이드보다 소프트웨어 경로의 추가 진단을 우선했습니다.
challenges:
  - problem: GPU 간 직접 통신의 제한과 노드 간 NCCL 처리량 저하 원인을 파악해야 했습니다.
    solution: cudaDeviceCanAccessPeer로 각 노드 내부 GPU 쌍의 P2P 미지원 상태를 확인하고 NCCL 디버그 로그에서 SHM 관련 경로와 노드 간 NET/Socket(GDR 미사용) 경로를 관찰했습니다. ACS 설정이 서로 다른 두 노드의 결과가 같아 ACS를 단독 원인으로 확정하지 않았습니다.
    result: 기본 25건 및 TCP 튜닝 10건의 AllReduce 테스트가 PASS했습니다. 실제 LLM 추론 성능은 아직 검증하지 않았습니다.
  - problem: 정상적인 호스트 10GbE 측정 결과와 달리 일반 Pod에서 Node A → Node B 단일 TCP 스트림이 평균 1.750Gbps에 머무는 방향 비대칭이 발생했습니다.
    solution: 동일 이미지·CPU 제한 조건에서 일반 Pod와 10GbE 직접 바인딩 hostNetwork 방식을 24회 교차 검증했습니다. 호스트 iperf3는 약 9.37Gbps였고 별도의 8Gbps 제한 30초 테스트에서는 재전송이 없었습니다.
    result: 단일 스트림 1.750→9.308Gbps, 4스트림 5.010→9.380Gbps로 회복했습니다. 방향 간 격차가 4.581→0.303Gbps로 약 93.4% 감소해 해당 테스트 조건에서 물리 링크 결함 가능성을 낮추고 Calico VXLAN·veth·네트워크 네임스페이스를 포함하는 경로로 병목 범위를 좁혔습니다. 단일 원인은 아직 확정하지 않았습니다.
benchmarks:
  - title: TCP 단일·다중 스트림 처리량 비교
    unit: Gbps
    maximum: 10
    rows:
      - { label: '1스트림 / 일반 Pod', value: 1.750, display: '1.750', series: baseline }
      - { label: '1스트림 / hostNetwork', value: 9.308, display: '9.308', series: comparison }
      - { label: '4스트림 / 일반 Pod', value: 5.010, display: '5.010', series: baseline }
      - { label: '4스트림 / hostNetwork', value: 9.380, display: '9.380', series: comparison }
    note: 같은 이미지와 CPU 제한으로 24회 교차 검증한 결과입니다. 각각 약 5.32배, 1.87배 차이입니다. hostNetwork는 진단용 비교 경로이며 운영 방식 전환을 완료했다는 의미가 아닙니다.
  - title: 방향별 TCP 처리량 격차
    unit: Gbps
    maximum: 5
    rows:
      - { label: 일반 Pod, value: 4.581, display: '4.581', series: baseline }
      - { label: hostNetwork, value: 0.303, display: '0.303', series: comparison }
    note: 방향 간 격차가 약 93.4% 감소했습니다.
  - title: NCCL AllReduce busBW (256MiB, 기본 조건)
    unit: GB/s
    maximum: 6
    rows:
      - { label: 노드 내 2GPU (범위 상한), value: 5.568, display: '4.014–5.568' }
      - { label: 노드 내 4GPU, value: 3.680, display: '3.680' }
      - { label: 노드 간 1+1GPU, value: 0.411, display: '0.411' }
      - { label: 노드 간 4+2GPU, value: 0.771, display: '0.771' }
    note: 2GPU 항목은 측정 범위이며 막대 길이는 범위 상한입니다. busBW는 NCCL의 정규화 통신 지표로 실제 물리 링크 처리량 또는 LLM 추론 속도가 아닙니다. 디버그 로깅 조건 재측정 값과 혼합하지 않았습니다.
evaluation:
  - metric: AllReduce 검증
    value: 35건 PASS
    context: 기본 25건, TCP 튜닝 10건
    caveat: 테스트 실행 성공이며 목표 성능이나 모델 추론 성공을 뜻하지 않습니다.
  - metric: GPU 등록
    value: RTX 3090 6장
    context: Kubernetes 및 Ray Worker 2대
    caveat: 하나의 LLM을 6GPU에서 분산 추론한 결과는 아직 없습니다.
plans:
  - title: 인프라·안정성 추가 검증
    items: [VXLAN 오프로드와 TCP 재전송 추가 진단, Calico 네트워크·호스트 정책 및 Tailscale ACL 적용 검증, PCIe 라이저 및 부하 전후 AER/Xid 점검, etcd 스냅샷 백업·복원 실습, Node A RAM 256GB 증설 및 추가 NVMe 검토]
  - title: 3모드 추론 설계
    items: ['Mode A: Node A 4GPU 및 Node B 2GPU 독립 vLLM 서빙', 'Mode B: Node A GPU·시스템 RAM 하이브리드 오프로드(llama.cpp/GGUF 등), Node B 독립 모델 리뷰·테스트 루프', 'Mode C: 6GPU 분산 추론(TP=2, PP=3 또는 다른 오프로드 후보) 구현 가능성 검증', GPU 중복 할당 방지 및 전환 왕복 테스트]
  - title: 서비스 및 관측성
    items: [기존 로컬 모델 스모크 테스트, 코딩 특화 모델 선정과 BF16·양자화 조건 비교, 코딩 정확도·추론 속도·TTFT 측정, LiteLLM 및 VS Code·OpenCode 등 에이전트 연동, Prometheus·Grafana·DCGM Exporter·node_exporter 검토]
limitations:
  - 144GiB는 두 노드에 있는 GPU 메모리 단순 합계로 단일 GPU 또는 통합 메모리가 아닙니다.
  - 단일 Control Plane 환경이며 HA가 구성되었다고 주장하지 않습니다. 사설망 기반으로 물리적 완전 폐쇄망과 다릅니다.
  - LLM 서빙, 모델 성능 평가, RAM 256GB 증설, 추가 보안 정책 및 코딩 에이전트 연동은 아직 계획 단계입니다. RAM 오프로드와 VRAM 성능도 동일하지 않습니다.
  - 공개 가능한 프로젝트 요약 및 실측 수치이며 내부 원본 기록, 식별 정보와 비공개 자료는 공개하지 않습니다.
visibility: private
---

### 하드웨어 구성 (2026년 12월 말 기준)

| 항목 | Node A | Node B |
| --- | --- | --- |
| CPU | Xeon Silver 4214R × 2 (24코어, 48스레드) | Xeon Silver 4112 (4코어, 8스레드) |
| 시스템 RAM | 96GB | 64GB |
| GPU | RTX 3090 24GiB × 4 | RTX 3090 24GiB × 2 |
| 물리 GPU 메모리 합계 | 96GiB | 48GiB |
| 저장소 | 240GB SATA SSD, 10TB·20TB HDD | 2TB NVMe SSD |
| 역할 | Control Plane, Worker, Ray Head 및 GPU Worker | Kubernetes Worker 및 Ray GPU Worker |

관리망은 1GbE, 연산망은 10GbE입니다. Node A의 256GB RAM 증설 및 메모리 채널 개선은 계획 단계이며 Node B의 PCIe 물리 연결 제약은 향후 부하 검증 대상으로 관리합니다.
