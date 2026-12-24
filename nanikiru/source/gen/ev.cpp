// 나니키루 계산기: 울지 않고 리치로 간다고 보고, 패를 버린 뒤 끝까지 쳤을 때의 평균 점수를 구한다
#include <bits/stdc++.h>
using namespace std;
typedef unsigned char u8; typedef array<u8,34> H; typedef array<float,40> F; // 0~19 평균 점수, 20~39 완성 확률
static vector<array<u8,10>> SU, HO; static int P5[10];
static void build(vector<array<u8,10>>&T,int n,bool runs){
  int N=P5[n]; T.assign(N,{}); for(auto&a:T)a.fill(99);
  function<void(int,vector<int>&,int,int,int)> rec=[&](int i,vector<int>&c,int m,int p,int code){
    T[code][m*2+p]=0; if(i>=n*3)return;
    for(int j=i;j<n*3;j++){int k=j/3,ty=j%3; if(ty==0&&m<4&&c[k]+3<=4){c[k]+=3;rec(j+1,c,m+1,p,code+3*P5[k]);c[k]-=3;}
      if(ty==1&&!p&&c[k]+2<=4){c[k]+=2;rec(j+1,c,m,1,code+2*P5[k]);c[k]-=2;}
      if(ty==2&&runs&&k<=n-3&&m<4&&c[k]<4&&c[k+1]<4&&c[k+2]<4){c[k]++;c[k+1]++;c[k+2]++;rec(j,c,m+1,p,code+P5[k]+P5[k+1]+P5[k+2]);c[k]--;c[k+1]--;c[k+2]--;}}
  };
  vector<int>c(n,0);rec(0,c,0,0,0);
  // 포함하면 0
  for(int x=0;x<N;x++)for(int k=0;k<n;k++)if(x/P5[k]%5)for(int q=0;q<10;q++)if(T[x-P5[k]][q]==0)T[x][q]=0;
  for(int x=N-1;x>=0;x--)for(int k=0;k<n;k++)if(x/P5[k]%5<4)for(int q=0;q<10;q++)T[x][q]=min<int>(T[x][q],T[x+P5[k]][q]+1);
}
static int shNorm(const H&h){
  int c[4]={0,0,0,0};for(int i=0;i<27;i++)c[i/9]+=h[i]*P5[i%9];for(int i=27;i<34;i++)c[3]+=h[i]*P5[i-27];
  int d[10];for(int q=0;q<10;q++)d[q]=SU[c[0]][q];
  const u8* L[3]={SU[c[1]].data(),SU[c[2]].data(),HO[c[3]].data()};
  for(int s=0;s<3;s++){int e[10];for(int m=0;m<5;m++){int a=99,b=99;for(int k=0;k<=m;k++){a=min(a,d[2*k]+L[s][2*(m-k)]);b=min(b,min(d[2*k+1]+L[s][2*(m-k)],d[2*k]+L[s][2*(m-k)+1]));}e[2*m]=a;e[2*m+1]=b;}memcpy(d,e,sizeof d);}
  return d[9]-1;
}
static int sh(const H&h){int p=0,k=0;for(int i=0;i<34;i++){p+=h[i]>=2;k+=h[i]>0;}return min(shNorm(h),6-p+max(0,7-k));}
struct Q{H hand;int dora,ind,red,bk,jk,turn;}; // red: bit per suit, bk/jk 27..30
static bool yao(int i){return i>=27||i%9==0||i%9==8;}
static double pts(int han,int fu,bool oya,bool ts){
  double b; if(han>=13)b=8000;else if(han>=11)b=6000;else if(han>=8)b=4000;else if(han>=6)b=3000;else if(han>=5)b=2000;else b=min(2000.0,fu*pow(2,han+2));
  auto u=[](double x){return ceil(x/100-1e-9)*100;};
  if(!ts)return u(b*(oya?6:4)); return oya?3*u(b*2):u(b*2)+2*u(b);
}
static double val(int han,int fu,bool oya,bool ts){return .7*pts(han,fu,oya,ts)+.3*pts(han+1,fu,oya,ts);}//뒷도라, 일발 어림
struct Solver{
  Q q;int T;double W[2];H un0;int N;
  struct K{H h;u8 k;bool operator==(const K&o)const{return h==o.h&&k==o.k;}};
  struct HK{size_t operator()(const K&k)const{uint64_t x=k.k+7;for(int i=0;i<34;i++)x=(x*5+k.h[i])*0x9E3779B97F4A7C15ull,x^=x>>29;return x;}};
  unordered_map<K,F,HK> memo; double haz[20]; long lim=0;
  void init(const Q&a){q=a;T=18-q.turn;memo.clear();N=136-14-1;for(int i=0;i<34;i++)un0[i]=4-q.hand[i]-(i==q.ind);
    for(int t=0;t<20;t++){int turn=18-t;haz[t]=1-min(.09,max(0.,(turn-4)*.009));}} // t=남은 쯔모 수
  int rem(const H&h,int x){int r=un0[x]-max(0,h[x]-q.hand[x]);return r<0?0:r;}
  // 화료 점수: 가장 높은 해석
  double score(const H&h,int w){
    bool oya=q.jk==27;int dr=h[q.dora];for(int s=0;s<3;s++)if((q.red>>s&1)&&h[s*9+4])dr++;
    double best=0;int kinds=0,pr=0,mx=0;bool ty=true,suits[3]={0,0,0},hon=false,yaoall=true;
    for(int i=0;i<34;i++)if(h[i]){kinds++;pr+=h[i]==2;mx=max<int>(mx,h[i]);if(yao(i))ty=false;else yaoall=false;if(i<27)suits[i/9]=1;else hon=true;}
    int sn=suits[0]+suits[1]+suits[2];int flush=sn==1?(hon?3:6):sn==0?13:0;
    if(pr==7){int han=1+2+dr+ty+flush+(yaoall?2:0);best=.4*val(han+1,25,oya,1)+.6*val(han,25,oya,0);}
    vector<pair<int,int>>ms;H c=h;
    function<void(int,int)>rec=[&](int i,int pair){
      while(i<34&&!c[i])i++;
      if(i==34){eval(ms,pair,w,dr,ty,flush,yaoall,oya,best);return;}
      if(c[i]>=3){c[i]-=3;ms.push_back({i,1});rec(i,pair);ms.pop_back();c[i]+=3;}
      if(i<27&&i%9<7&&c[i+1]&&c[i+2]){c[i]--;c[i+1]--;c[i+2]--;ms.push_back({i,0});rec(i,pair);ms.pop_back();c[i]++;c[i+1]++;c[i+2]++;}
    };
    for(int p=0;p<34;p++)if(c[p]>=2){c[p]-=2;rec(0,p);c[p]+=2;}
    return best;
  }
  void eval(vector<pair<int,int>>&ms,int p,int w,int dr,bool ty,int flush,bool yaoall,bool oya,double&best){
    if(ms.size()!=4)return;int han=1+dr+ty+flush;int fu=0;int tri=0;map<int,int>run;bool chan=true,jun=true,anyrun=false;int yh=0,drg=0,wnd=0;
    for(auto&m:ms){if(m.second){tri++;fu+=yao(m.first)?8:4;if(m.first>=31){yh++;drg++;}if(m.first==q.bk)yh++;if(m.first==q.jk)yh++;if(!yao(m.first))chan=jun=false;if(m.first>=27)jun=false;}
      else{run[m.first]++;anyrun=true;int n=m.first%9;if(n!=0&&n!=6)chan=jun=false;}}
    if(!yao(p))chan=jun=false;if(p>=27)jun=false;
    int pf=(p>=31?2:0)+(p==q.bk?2:0)+(p==q.jk?2:0);
    han+=yh;if(drg==3)han+=13;if(drg==2&&p>=31)han+=2;
    int ip=0;for(auto&r:run)ip+=r.second/2;if(ip==2)han+=3;else if(ip==1)han+=1;
    for(int n=0;n<7;n++)if(run.count(n)&&run.count(n+9)&&run.count(n+18))han+=2;
    for(int s=0;s<3;s++)if(run.count(s*9)&&run.count(s*9+3)&&run.count(s*9+6))han+=2;
    if(anyrun){if(jun)han+=3;else if(chan)han+=2;}
    if(yaoall)han+=2;
    // 대기
    int L=0;
    auto go=[&](int wf,bool ry,bool shan){
      for(int k=0;k<1;k++){
        bool pin=tri==0&&pf==0&&ry;
        int ftri=fu,an=tri;if(shan){ftri-=yao(w)?4:2;an--;}
        int hr=han+pin+(an==3?2:0)+(an==4?13:0)+(tri==4&&an<4?2:0),ht=han+1+pin+(tri==3?2:0)+(tri==4?13:0);
        int fr=pin?30:(20+10+ftri+pf+wf+9)/10*10,ft=pin?20:(20+2+fu+pf+wf+9)/10*10;
        best=max(best,.4*val(ht,ft,oya,1)+.6*val(hr,fr,oya,0));}
    };(void)L;
    if(p==w)go(2,false,false);
    for(auto&m:ms){if(m.second){if(m.first==w)go(0,false,true);}else{int d=w-m.first;if(d<0||d>2)continue;int n=m.first%9;if(d==1)go(2,false,false);else if((d==2&&n==0)||(d==0&&n==6))go(2,false,false);else go(0,true,false);}}
  }
  F f(const H&h,int s,int k){
    if(lim-- <0)throw 1;
    K key{h,(u8)k};auto it=memo.find(key);if(it!=memo.end())return it->second;
    F R{};
    if(s==0){double p=0,v=0;for(int x=0;x<34;x++){int r=rem(h,x);if(!r||h[x]>=4)continue;H g=h;g[x]++;if(sh(g)<0){p+=r;v+=r*score(g,x);}}
      // 쯔모 1 + 다른 세 사람이 버리는 패에서 론 1.5
      double c=2.5/N,pp=min(.9,p*c);double av=p?v/p:0;double z=0,y=0;for(int t=1;t<=T;t++){z=haz[t]*(pp*av+(1-pp)*z);R[t]=z;y=haz[t]*(pp+(1-pp)*y);R[20+t]=y;}
      return memo[key]=R;}
        struct E{int r;F v;};vector<E>es;
    for(int x=0;x<34;x++){int r=rem(h,x);if(!r||h[x]>=4)continue;H g=h;g[x]++;int s1=sh(g);
      F b{};bool ok=false;
      if(s1<s){for(int d=0;d<34;d++)if(g[d]){g[d]--;if(sh(g)==s1){auto v=f(g,s1,k);for(int t=0;t<20;t++)if(v[t]>b[t]){b[t]=v[t];b[20+t]=v[20+t];}ok=true;}g[d]++;}}
      else if(k>0){for(int d=0;d<34;d++)if(g[d]&&d!=x){
          // 이어지는 패로 바꾸는 경우만 본다
          bool near=h[x]>0||(x<27&&((x%9>0&&h[x-1])||(x%9<8&&h[x+1])||(x%9>1&&h[x-2])||(x%9<7&&h[x+2])));if(!near&&x!=q.dora)break;
          g[d]--;if(sh(g)==s){auto v=f(g,s,k-1);for(int t=0;t<20;t++)if(v[t]>b[t]){b[t]=v[t];b[20+t]=v[20+t];}ok=true;}g[d]++;}}
      if(ok)es.push_back({r,b});}
    for(int t=1;t<=T;t++){double z=0,y=0;int u=0;for(auto&e:es){bool b=e.v[t-1]>R[t-1];z+=e.r*(double)(b?e.v[t-1]:R[t-1]);y+=e.r*(double)(b?e.v[19+t]:R[19+t]);u+=e.r;}z+=(N-u)*(double)R[t-1];y+=(N-u)*(double)R[19+t];R[t]=haz[t]*z/N;R[20+t]=haz[t]*y/N;}
    return memo[key]=R;
  }
};
static mt19937 rng;
static string ts(int i,bool red=false){return string(1,red?'0':char('1'+(i<27?i%9:i-27)))+"mpsz"[i/9];}
static bool lone(const H&h){for(int i=0;i<34;i++)if(h[i]==1){if(i>26)return true;bool n=false;for(int d:{-2,-1,1,2}){int j=i+d;if(j>=0&&j<27&&j/9==i/9&&h[j])n=true;}if(!n)return true;}return false;}
static int uke(const H&h,const H&un,int s,vector<int>*o=0){int n=0;for(int x=0;x<34;x++)if(h[x]<4&&un[x]){H g=h;g[x]++;if(sh(g)<s){n+=un[x];if(o)o->push_back(x);}}return n;}
static bool analyze(const Q&q,ostream&os,int K,bool back){
  Solver S;S.init(q);S.lim=back?3000000:6000000;int s=sh(q.hand);if(s<1||s>3)return false;
  H un;for(int i=0;i<34;i++)un[i]=4-q.hand[i]-(i==q.ind);
  stringstream o;o<<"{\"h\":[";bool first=true;
  for(int i=0;i<34;i++)for(int k=0;k<q.hand[i];k++){bool red=k==0&&i<27&&i%9==4&&(q.red>>(i/9)&1);o<<(first?"":",")<<"\""<<ts(i,red)<<"\"";first=false;}
  o<<"],\"ind\":\""<<ts(q.ind)<<"\",\"b\":"<<q.bk-26<<",\"j\":"<<q.jk-26<<",\"t\":"<<q.turn<<",\"s\":"<<s<<",\"d\":[";first=true;
  // 빨간 5와 그냥 5가 같이 있으면 둘을 따로 본다
  Solver S0;bool two=false;for(int i=0;i<3;i++)two|=(q.red>>i&1)&&q.hand[i*9+4]>1;
  try{for(int d=0;d<34;d++)if(q.hand[d])for(int rr=0;rr<2;rr++){
      bool hasred=d<27&&d%9==4&&(q.red>>(d/9)&1);if(rr&&!(hasred&&q.hand[d]>1))continue;
      bool isred=rr||(hasred&&q.hand[d]==1);
      H g=q.hand;g[d]--;int s1=sh(g);F v;int n=0;Solver*P=&S;
      if(rr){Q q2=q;q2.red&=~(1<<(d/9));S0.init(q2);S0.lim=S.lim;P=&S0;}
      if(s1==s){v=P->f(g,s,s<=2?K:min(K,1));n=uke(g,un,s);}else v=P->f(g,s1,0);
      o<<(first?"":",")<<"[\""<<ts(d,isred)<<"\","<<(int)round(v[S.T])<<","<<n<<","<<s1-s<<","<<(int)round(v[20+S.T]*1000)<<"]";first=false;}}catch(int){return false;}
  o<<"]}";os<<o.str()<<"\n";return true;
}
static int parse(char c,char s){return (s=='m'?0:s=='p'?9:s=='s'?18:27)+(c=='0'?4:c-'1');}
int main(int c,char**v){
  P5[0]=1;for(int i=1;i<10;i++)P5[i]=P5[i-1]*5;build(SU,9,true);build(HO,7,false);
  string m=v[1];
  if(m=="one"){// one hand ind bk jk turn
    Q q{};string h=v[2];vector<char>b;for(char ch:h){if(isdigit(ch))b.push_back(ch);else{for(char x:b){int i=parse(x,ch);q.hand[i]++;if(x=='0')q.red|=1<<(i/9);}b.clear();}}
    q.ind=parse(v[3][0],v[3][1]);int i=q.ind;q.dora=i<27?i/9*9+(i%9+1)%9:i<31?27+(i-27+1)%4:31+(i-31+1)%3;q.bk=26+atoi(v[4]);q.jk=26+atoi(v[5]);q.turn=atoi(v[6]);
    int K=c>7?atoi(v[7]):1;analyze(q,cout,K,c>8);return 0;}
  rng.seed(atoi(v[2]));int want=atoi(v[3]);int made=0;
  while(made<want){
    vector<int>w;for(int i=0;i<34;i++)for(int k=0;k<4;k++)w.push_back(i*4+k);shuffle(w.begin(),w.end(),rng);
    Q q{};int pos=0;q.ind=w[pos++]/4;int i=q.ind;q.dora=i<27?i/9*9+(i%9+1)%9:i<31?27+(i-27+1)%4:31+(i-31+1)%3;
    q.bk=rng()%10<7?27:28;q.jk=27+rng()%4;int turn=3+rng()%6;int redid[3]={0,0,0};
    auto add=[&](int id){q.hand[id/4]++;int t=id/4;if(t<27&&t%9==4&&id%4==0)redid[t/9]=1;};
    for(int k=0;k<13;k++)add(w[pos++]);
    H seen{};seen[q.ind]++;
    for(int t=1;t<turn;t++){add(w[pos++]);int s=sh(q.hand);if(s<1)break;H un;for(int k=0;k<34;k++)un[k]=4-q.hand[k]-(k==q.ind);
      int bd=-1;double bs=-1;for(int d=0;d<34;d++)if(q.hand[d]){H g=q.hand;g[d]--;if(sh(g)!=s)continue;double z=uke(g,un,s)+(d>=27?.6:yao(d)?.4:0)-(d==q.dora?4:0)-(d>=31||d==q.bk||d==q.jk?.3:0);if(z>bs){bs=z;bd=d;}}
      q.hand[bd]--;if(bd<27&&bd%9==4&&!q.hand[bd])redid[bd/9]=0;}
    int n=0;for(int k=0;k<34;k++)n+=q.hand[k];if(n!=13)continue;add(w[pos++]);q.turn=turn;q.red=redid[0]|redid[1]<<1|redid[2]<<2;
    if(lone(q.hand))continue;int s=sh(q.hand);if(s<1||s>2)continue;
    if(analyze(q,cout,s==1?2:1,true)){made++;cout.flush();}
  }
}
