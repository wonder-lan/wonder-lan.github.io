import{K as a,d as n,e as p,L as i}from"./chunks/framework.C3N6HCox.js";const l="/assets/review-p003-01.bIglmv_T.jpg",e="/assets/review-p004-01.ByUXSN6b.jpg",t="/assets/review-p004-02.DH-yxeoZ.jpg",c="/assets/review-p007-01.DlmkJE66.jpg",d="/assets/review-p011-01.rhBgwGwM.jpg",o="/assets/review-p011-02.ohGTOBWw.jpg",b="/assets/review-p012-01.C06oarCy.jpg",r="/assets/review-p012-02.C_mZ2IdP.jpg",h="/assets/review-p012-03.CXtqQVdL.jpg",u="/assets/review-p013-01.BZB5q1b4.jpg",g="/assets/review-p013-02.BfrPwknx.jpg",f="/assets/review-p014-01.Db_KjOAT.jpg",m="/assets/review-p014-02.BbjhmZ21.jpg",v="/assets/review-p015-01.C3zKMfmA.jpg",x="/assets/review-p015-02.y7zz1YdI.jpg",y="/assets/review-p015-03.DSTgeIwz.jpg",k="/assets/review-p015-04.DyUsqJhd.jpg",w="/assets/review-p016-01.DDRXo_Ba.jpg",C="/assets/review-p016-02.CO-b1RH2.jpg",_="/assets/review-p018-01.DPXHLoy4.jpg",O="/assets/review-p019-01.CnhJee0a.jpg",j="/assets/review-p019-02.0ZyB7usM.jpg",S="/assets/review-p021-01.BMWhbKur.jpg",z="/assets/review-p022-01.Rg486ReM.jpg",B="/assets/review-p023-01.CNlvZ843.jpg",N="/assets/review-p023-02.CyHABDfT.jpg",T="/assets/review-p023-03.T327HjYC.jpg",A="/assets/review-p024-01.DhLttw5N.jpg",L="/assets/review-p024-02.C3tm-8c0.jpg",M="/assets/review-p025-01.PLOsNbr9.jpg",D="/assets/review-p026-01.B_ri24kt.jpg",H="/assets/review-p026-02.CMvBgogy.jpg",E="/assets/review-p026-03.DsKoBmXv.jpg",K=JSON.parse('{"title":"数据结构复习笔记","description":"","frontmatter":{"title":"数据结构复习笔记","noteId":"algorithms-review-nju"},"headers":[],"relativePath":"courses/algorithms/review.md","filePath":"courses/algorithms/review.md"}'),I={name:"courses/algorithms/review.md"};function P(R,s,V,U,F,q){return n(),p("div",null,[...s[0]||(s[0]=[i(`<h2 id="h-9134b008252f" tabindex="-1">第一章</h2><h3 id="h-170c2dbdb893" tabindex="-1">概念</h3><ul><li id="p-6e1291be0c21">数据结构：描述数据对象和数据对象之间关系的统称（物理结构+逻辑结构+操作实现）</li><li id="p-3535ea19b024">线性结构：有序的数据元素的集合，存在着一对一的关系（线性表、数组、栈、队列、字符串、广义表）</li><li id="p-cfb2b55a96d0">非线性结构：每个元素可能与零个或者多个数据元素有着联系（树、图）</li><li id="p-fa850faf9ed9">物理结构：从具体实现视图看，是面向计算机的</li><li id="p-9528d193d37f">逻辑结构：从用户视图看，是面向问题的</li><li id="p-83f6afee080b">面向对象：一种程序编写思想；封装、继承、多态、通信</li><li id="p-1bb648e3994b">*面向对象* ：</li><li id="p-8eec246a431b">把数据及对数据的操作方法放在一起，作为一个相互依存的整体——对象。对同类对象抽象出其共性，形成类。类中的大多数数据，只能用本类的方法进行处理。类通过一个简单的外部接口与外界发生关系，对象与对象之间通过消息进行通信。程序流程由用户在使用中决定。</li><li id="p-3defae5820bf">算法：为了解决某个问题的一系列操作；input/output specified , definiteness , effectiveness , finiteness</li><li id="p-448ad7f013c0">递归：在过程或函数里面调用自身，把复杂的问题的求解推到比原问题更简单的问题的求解；</li><li id="p-ed9c5afcb786">一个明确的递归结束条件，称为递归出口</li><li id="p-57d53dd19e0d">eg. 阶乘，斐波那契，汉诺塔，二分查找，全排列;</li><li id="p-e22c67309066">泛型：方法的逻辑关系与对象基本类型无关，Java用Object这样的超类实现泛型</li></ul><h3 id="h-c029f8666248" tabindex="-1">出现的算法/程序</h3><ul><li id="p-93e530bff7f0">递归实例</li><li id="p-b9ce362c77cf">1. 阶乘</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>static long factorial( int n ){</span></span>
<span class="line"><span>    if(n&lt;=1)return 1;</span></span>
<span class="line"><span>    else return n*factorial(n-1);</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-715498c0fd57">2. 斐波那契（与迭代区分）</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>public static long fib(long n){</span></span>
<span class="line"><span>    if(n==0||n==1)return n;</span></span>
<span class="line"><span>    else return fib(n-1)+fib(n-2);</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-9b9823e763a5">3. 二分查找</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>int binarySearch(int[] a, int l, int r, int mid){</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-d422abf10fbd">4. 汉诺塔</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void move(int n, char source, char dest, char aux){</span></span>
<span class="line"><span>    if(n==1) Move d1 from sourceTower to destTower;</span></span>
<span class="line"><span>    else{</span></span>
<span class="line"><span>        move(n-1, source, aux, dest);//把剩下的盘先全部移到空闲的柱</span></span>
<span class="line"><span>        Move d1 from sourceTower to destTower;//再把最后一个移到目标位置</span></span>
<span class="line"><span>        move(n-1, aux, dest, source);//再把剩下的盘移回来</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-d7b2b5c18da2">5. 全排列</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void perm(char[] list, int k, int m){//初始k为0，m为最后一个元素脚标</span></span></code></pre></div><ul><li id="p-31817c99d9ec">//k用来确定打印到第几个了</li></ul><details class="code-fold" open><summary><span class="code-name">text</span><span>15 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    int i;</span></span>
<span class="line"><span>    if (k==m){</span></span>
<span class="line"><span>        for(i=0; i&lt;=m ; i++){//逐个</span></span>
<span class="line"><span>            print(list[i]);</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>        println();//打印换行符</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    else {//n个数全排列 = 做n次(n-1)个数的全排列</span></span>
<span class="line"><span>        for(i=k; i&lt;=m; i++){</span></span>
<span class="line"><span>            swap(list[k], list[i]);</span></span>
<span class="line"><span>            perm(list, k+1, m);</span></span>
<span class="line"><span>            swap(list[k], list[i]);</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div></details><h2 id="h-41781c74530e" tabindex="-1">第二章 algorithm analysis</h2><h3 id="h-170c2dbdb893-2" tabindex="-1">概念</h3><ul><li id="p-0bfc68dacff9">时间复杂度：程序运行完成所需要的时间，关键的是计数中间的关键的操作个数</li><li id="p-b1f6885acd39">空间复杂度：运行完成程序所需要的内存空间</li><li id="p-cf681a11646b">最优复杂度/最差复杂度/平均复杂度（只考等概率、算术平均）</li><li id="p-1084ce57ee47">大O表示法：渐进性时间分析方法，文件规模比较大的情况下的算法时间复杂度问题</li></ul><h3 id="h-e44976409a5d" tabindex="-1">计算</h3><ul><li id="p-f63105ebca23">数据比较次数，移动次数，复杂度——只算关键步骤</li></ul><p><img src="`+l+`" alt="第 3 页配图" width="1503" height="820" loading="lazy" decoding="async"></p><h3 id="h-2f6512f9c1a9" tabindex="-1">算法/程序</h3><ul><li id="p-43280c17f221">最大子序列的和</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>**O(N^3)**</span></span></code></pre></div><ul><li id="p-54d67811b6f6">//求所有子序列的和的最大值</li></ul><details class="code-fold" open><summary><span class="code-name">text</span><span>10 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    for(int i=0; i&lt;len; i++){</span></span>
<span class="line"><span>        for(int j=i; j&lt;len; j++){</span></span>
<span class="line"><span>            int thisSum=0;</span></span>
<span class="line"><span>            for(int k=i; k&lt;=j;k++){</span></span>
<span class="line"><span>                thisSum += a[k];</span></span>
<span class="line"><span>            }</span></span>
<span class="line"><span>            if(thisSum &gt; maxSum) maxSum=thisSum;</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>**O(N^2)**</span></span></code></pre></div></details><ul><li id="p-0f2621df0e1c">//如果子序列后面加负数肯定不可能是最大和</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>**O(NlogN)** 分治法</span></span></code></pre></div><ul><li id="p-cd5f30bb3907">//要么在左半，要么在右半，要么跨越中间</li></ul><p><img src="`+e+'" alt="第 4 页配图" width="1503" height="976" loading="lazy" decoding="async"></p><p><img src="'+t+`" alt="第 4 页配图" width="1503" height="1125" loading="lazy" decoding="async"></p><ul><li id="p-367038c343fd">求最大公因数——辗转相除法</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>static long gcd(long m, long n){</span></span>
<span class="line"><span>    while(n!=0){</span></span>
<span class="line"><span>        long rem=m % n;</span></span>
<span class="line"><span>        m=n;</span></span>
<span class="line"><span>        n=rem;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    return m;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>//O(logN)</span></span></code></pre></div><ul><li id="p-0a99c9039d71">第k大元素</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>**用数组实现** O(n^2)</span></span></code></pre></div><ul><li id="p-a8ffdffbea03">//读入后一个一个处理</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>**用最大堆实现** O(nlogn)</span></span>
<span class="line"><span>    //建堆O(n);k次delete后修堆O(klogn)</span></span></code></pre></div><h2 id="h-a5040c2d2fd8" tabindex="-1">第三章 List、Stack、Queue</h2><h3 id="h-2facc8afc84f" tabindex="-1">理论</h3><p id="p-65d9006acb15">——线性表、栈和队列是逻辑上的结构，在物理上可以用数组和链表来实现</p><ul><li id="p-32bffcae262a">线性表：数或值的结构，一般为相同类型</li><li id="p-e7b366fc659b">数组：数组向系统请求一块连续内存，大小由程序员定</li><li id="p-62ac7d9b8433">单链表：非连续内存，一个node存一个指针、一个数据，最后一个指针指向null</li><li id="p-76e034a36770">栈：插入和删除都发生在最后面的链表，LIFO(后进先出)列表</li><li id="p-93d69daecb68">数据：栈中元素，栈底bottom 指针，栈顶top 指针</li><li id="p-1df232f29b8d">方法：push，pop ——时间复杂度都是O(1)</li><li id="p-1274203b045b">队列：一个队列是一个添加和删除在不同端发生的线性链表，FIFO(先进先出)列表</li></ul><h3 id="h-62acd1aca060" tabindex="-1">具体实现</h3><ul><li id="p-d6bb6b929a68">实现线性表</li><li id="p-685bb17fdb2b">数组</li><li id="p-0058d96e9be9">取一个元素的复杂度为O(1)</li><li id="p-22b9f0b66212">方法</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>顺序查找 search(x): 时间复杂度O(n), 平均算法复杂度O((n+1)/2),</span></span></code></pre></div><ul><li id="p-b96d9a946b58">平均数据访问次数n/2</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>删除 remove(k,x): 最好/最坏/平均复杂度 O(n), 平均移动次数 (n-</span></span>
<span class="line"><span>1)/2</span></span>
<span class="line"><span>插入 insert(x,i): 平均移动次数 n/2</span></span></code></pre></div><ul><li id="p-5616d9d58a71">单链表</li><li id="p-341ef1eca89b">头结点Header（“带有头结点的单链表HL”）</li><li id="p-22b9f0b66212-2">方法</li><li id="p-4e50ebe04892">//先查询，后删除、插入</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>查询当前节点 find(x); 时间复杂度O(n)</span></span>
<span class="line"><span>查询父节点 findprevious(x); 时间复杂度O(n)</span></span>
<span class="line"><span>删除 remove(index,x); 时间复杂度O(1) //不包括查询</span></span>
<span class="line"><span>插入 Insert(x,pointer); 时间复杂度O(1)</span></span></code></pre></div><ul><li id="p-5182c061384e">链表详解——Java中指针不可以加减</li><li id="p-5616d9d58a71-2">单链表</li><li id="p-85ac641ce7de">向表尾插入：</li><li id="p-32cae044a315">向表头插入：</li><li id="p-a9bbc10e1c98">删除：</li><li id="p-4889e6503054">静态链表：使用结构体数组来构造，结构体数组内的每一个元素充当静态链表的结点,每个结点都包含数据域与游标这两部分</li><li id="p-864482379dca">内存分配与释放：</li></ul><details class="code-fold" open><summary><span class="code-name">text</span><span>11 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    alloc; free</span></span>
<span class="line"><span>查询 find(x)</span></span>
<span class="line"><span>插入 insert(x,p) //要先alloc</span></span>
<span class="line"><span>    {</span></span>
<span class="line"><span>        int i = Malloc_SL(space);//申请空间</span></span>
<span class="line"><span>    if(i == 0)//如果为零表示申请空间失败</span></span>
<span class="line"><span>    {</span></span>
<span class="line"><span>        printf(&quot;申请节点空间失败.\\n&quot;);</span></span>
<span class="line"><span>        return;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    space[i].data = x;</span></span></code></pre></div></details><ul><li id="p-06943c3ae646">//如果之前静态链表中无数据结点，需要更改头结点的指向</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    if(space[0].cur == -1)</span></span>
<span class="line"><span>    {</span></span>
<span class="line"><span>        space[i].cur = -1;</span></span>
<span class="line"><span>        //space[0].cur = i;</span></span>
<span class="line"><span>    }</span></span></code></pre></div><ul><li id="p-76aeb55829b1">else //如果之前已经有数据结点那么直接头插</li></ul><details class="code-fold" open><summary><span class="code-name">text</span><span>12 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    {</span></span>
<span class="line"><span>        space[i].cur = space[0].cur;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    space[0].cur = i;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>删除 delete(x) //同样先findprevious，注意删完要free</span></span>
<span class="line"><span>    {</span></span>
<span class="line"><span>        int i = space[0].cur;</span></span>
<span class="line"><span>        space[0].cur = space[i].cur;</span></span>
<span class="line"><span>        Free_SL(space,i);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    }</span></span></code></pre></div></details><p><img src="`+c+`" alt="第 7 页配图" width="1348" height="859" loading="lazy" decoding="async"></p><ul><li id="p-57e0f9033db3">左边为逻辑视图，右边为机器的处理方案</li><li id="p-05cf53eeb164">双链表：双链表的结点中有两个指针prior和next，分别指向前驱结点和后继结点循环链表：是一种头尾相接的链表 ,最后一个结点的指针域指向头结点</li><li id="p-3560430463d7">栈的实现</li><li id="p-5616d9d58a71-3">单链表</li></ul><details class="code-fold" open><summary><span class="code-name">text</span><span>30 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>**结构**</span></span>
<span class="line"><span>public class StackLi {</span></span>
<span class="line"><span>    public StackLi(){ topOfStack = null; }</span></span>
<span class="line"><span>    public boolean isFull(){ return false; }</span></span>
<span class="line"><span>    public boolean isEmpty(){ return topOfStack = = null; }</span></span>
<span class="line"><span>    public void makeEmpty(){ topOfStack = null; }</span></span>
<span class="line"><span>    public void push(object x)</span></span>
<span class="line"><span>    public object top()</span></span>
<span class="line"><span>    public void pop() throws Underflow;</span></span>
<span class="line"><span>    public object topAndPop()</span></span>
<span class="line"><span>    private  ListNode  topOfStack;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>**方法**</span></span>
<span class="line"><span>public void push(object x){</span></span>
<span class="line"><span>    topOfStack = new ListNode(x, topOfStack);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>public object top(){</span></span>
<span class="line"><span>    if(isEmpty())return null;</span></span>
<span class="line"><span>    else return topOfStack.element;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>public void pop() throws Underflow {</span></span>
<span class="line"><span>    if(isEmpty())throw new Underflow();</span></span>
<span class="line"><span>    else topOfStack = topOfStack.next;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>public object topAndPop(){</span></span>
<span class="line"><span>    if(isEmpty())return null;</span></span>
<span class="line"><span>    object topItem = topOfstack.element;</span></span>
<span class="line"><span>    topOfStack = topOfStack.next;</span></span>
<span class="line"><span>    return topItem;</span></span>
<span class="line"><span>}</span></span></code></pre></div></details><ul><li id="p-685bb17fdb2b-2">数组</li></ul><details class="code-fold" open><summary><span class="code-name">text</span><span>38 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>**结构**</span></span>
<span class="line"><span>public class stackAr {</span></span>
<span class="line"><span>    public StackAr()</span></span>
<span class="line"><span>    public StackAr(int capacity)</span></span>
<span class="line"><span>    public boolean isEmpty(){ return topOfStack = = -1; }</span></span>
<span class="line"><span>    public boolean isFull(){ return topOfStack = =</span></span>
<span class="line"><span>theArray.length – 1; }</span></span>
<span class="line"><span>    public void makeEmpty(){ topOfStack = -1; }</span></span>
<span class="line"><span>    public void push(object x) throws  overflow public object</span></span>
<span class="line"><span>top()</span></span>
<span class="line"><span>    public void pop() throws  Underflow public object topAndPop()</span></span>
<span class="line"><span>    private object [] theArray;</span></span>
<span class="line"><span>    private int topOfStack;</span></span>
<span class="line"><span>    static final int DEFAULT_CAPACITY = 10;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>**方法**</span></span>
<span class="line"><span>public StackAr(int capacity) { //初始化给定大小的栈</span></span>
<span class="line"><span>    theArray = new object [capacity];</span></span>
<span class="line"><span>    topOfStack = -1;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>public void push(object x) throws Overflow {</span></span>
<span class="line"><span>    if (isfull())throw new Overflow();</span></span>
<span class="line"><span>    else theArray[++topOfStack] = x;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>public object top() {</span></span>
<span class="line"><span>    if( isEmpty())return null;</span></span>
<span class="line"><span>    return theArray[ topOfStack ];</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>public void pop() throws Underflow {</span></span>
<span class="line"><span>    if(isEmpty()) throw new Underflow( );</span></span>
<span class="line"><span>    theArray[ topOfStack-- ] = null;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>public object topAndPop() {</span></span>
<span class="line"><span>    if(isEmpty()) return null;</span></span>
<span class="line"><span>    object topItem = top( );</span></span>
<span class="line"><span>    theArray[ topOfStack-- ] = null;</span></span>
<span class="line"><span>    reurn topItem;</span></span>
<span class="line"><span>}</span></span></code></pre></div></details><ul><li id="p-2482e3e69072">队列的实现（插入和删除在不同端进行）</li><li id="p-685bb17fdb2b-3">数组</li><li id="p-68ac40d7870b">数组第一个元素表示头，最后一个元素表示尾</li><li id="p-5616d9d58a71-4">单链表</li><li id="p-99e1734b7247">//注意bottom是指向最后一个元素，top是指向第一个元素</li></ul><h3 id="h-2f6512f9c1a9-2" tabindex="-1">算法/程序</h3><ul><li id="p-876dd3d1e127">约瑟夫问题</li><li id="p-9adbae0c4d6a">**循环链表实现**</li><li id="p-89730b4bf99b">多项式相加</li><li id="p-c630bcfdb778">**两个单链表实现**</li><li id="p-59d73ad5cf3a">括号匹配</li><li id="p-e1153ff828e5">中缀变成后缀表达式</li><li id="p-d4d3c7228aa1">杨辉三角</li><li id="p-0591d1f12a0e">寻找路径</li></ul><h2 id="h-103f81790039" tabindex="-1">第四章 Tree</h2><h3 id="h-170c2dbdb893-3" tabindex="-1">概念</h3><ul><li id="p-518a7ab17e65">树：结点的集合，这个集合可能为空，否则这个树是由一个特殊的根节点和0个或多个子树组成</li><li id="p-74827926c771">叶节点：树里面度数为0的节点</li><li id="p-04e6be8667db">分支节点：树里面度数不为0的节点</li><li id="p-fb2df3080655">节点的度数：有多少个子节点</li><li id="p-456b6eff2019">树的度数：树里面结点的最大的度数</li><li id="p-e9f30b084c4f">树的高度：所有节点的最大层次数</li><li id="p-1c9c0746d92f">二叉树：二叉树的每个结点的度数为2，如果有子树，则子树均为二叉树，并且被称为左子树和右子树</li><li id="p-bde7d2262e48">二叉树的性质</li><li id="p-0576d170423f">n个结点的二叉树之间有n-1条边</li><li id="p-66cc3c5dbe5b">第i层的节点数最多是2^i个</li><li id="p-d33ed9b30fd5">高度为h(从0开始计)的二叉树中结点最少h+1个，最多2（h+1）-1</li><li id="p-e1fe20177f57">如果一颗二叉树有n0个树叶，并且结点度数为2的节点有n2个，则</li><li id="p-5c128d1f0023">n0=n2+1个</li><li id="p-e5b81aa429c9">有n个结点的二叉树的高度最大为n-1，最小为log2(n+1)(向上取整)-1</li><li id="p-04143430656d">1. 满二叉树：将二叉树排满，也就是如果高度为n的树，其节点数为2^(n+1)-1</li><li id="p-9c1b2e55cbb5">2. 完全二叉树：从上到下，从左到右进行编码，最后一层可以不全满</li><li id="p-6a981bcc7006">3. 线索二叉树：在树的节点中加入一个指针(根据遍历算法的结果来加左/右指针)，让二</li><li id="p-b806e9ec613d">叉树遍历的速度更快</li><li id="p-6035f06e2c80">唯二空指针：最左边节点的左指针，最右边节点的右指针</li><li id="p-7a39e5bdbabe">4. 哈夫曼树：带权外路径长度最小的增长树</li><li id="p-58f9655259a6">增长树：在原树的节点上增加1/2个空树叶，使得原来的树的每一个度数都为2</li><li id="p-0edc2e51c01c">外路径：根到每个外结点(增长树的叶子)的路径长度的总和(边数)</li><li id="p-2db5392af19d">内路径：根到原来的树上每一个节点到树根的长度的综合</li><li id="p-d5aae46eed48">带权路径长度：每个结点的权重占有一定的值</li><li id="p-8afbf53b716b">搜索树</li><li id="p-6800ab8edc63">1. 二叉搜索树：每一个元素都含有一个独一无二的关键字，左子树的关键字小于根中的</li><li id="p-52677c066203">关键字，右子树的关键字大于根中的关键字，根的左右子树还是二叉搜索树</li><li id="p-540ff84170ee">树的深度影响复杂度，最坏情况O(N)，最好情况O(logN)</li><li id="p-d6f8d5f6d8d3">2. AVL树：对于每一个结点，其左子树和右子树的高度之差不超过1——增加二叉搜索</li><li id="p-7fbcdc50f21d">树的平衡性并且减小平均搜索高度</li><li id="p-ed74ecd33fa6">AVL树高：根节点到每一个叶节点之间的所有路径的最长的一条</li><li id="p-9eecd7ea9e05">x节点的平衡因子：x的右树的高度-x的左树的高度</li><li id="p-95d0810d4bea">3. m路搜索树：如果是一个非空的树，则满足在相应的扩展搜索树(用外部节点替换零指</li><li id="p-837cd48b5edf">针获得)中，每个内部节点最多有m个子节点，每个节点最多有m-1个元素</li><li id="p-45e43bb933e7">叶子节点数 = 非叶子元素数 + 1 （每个具有p个元素的节点正好有p+1个子节点）</li><li id="p-64bad69017c7">4. Btree： m阶的B树是一个m叉搜索树。如果B树不为空，则B树有每个根结点至少有</li><li id="p-0431ccc4a026">两个子女，所有的外节点必须都在同一层</li><li id="p-d18b37ba8dc6">所有内节点都至少有m/2(向上取整)个子结点</li><li id="p-1a01e7797e10">外节点个数是元素总数量加一</li><li id="p-21c81d559152">5. B+树：所有叶结点都处于同一层次上，包含了全部关键码及指向相应数据对象存放地</li><li id="p-e231aed3a1d7">址，关键码按关键码从小到大顺序链接</li></ul><h3 id="h-62acd1aca060-2" tabindex="-1">具体实现</h3><ul><li id="p-1cf7093a9b29">完全二叉树/堆的实现</li><li id="p-388557688b3f">数组：其标记为其在数组中的下标，使用数组来存储</li><li id="p-eea282c28c40">//一般二叉树会有空闲位置</li><li id="p-bb3a95a061b1">链表（L-R链表存储）：</li></ul><details class="code-fold" open><summary><span class="code-name">text</span><span>10 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class BinaryNode {</span></span>
<span class="line"><span>    BinaryNode(){Left=Right=0;}</span></span>
<span class="line"><span>    BinaryNode(Object e)</span></span>
<span class="line"><span>        {element=e; Left=Right=0;}</span></span>
<span class="line"><span>    BinaryNode(Object e,  BinaryNode l, BinaryNode r)</span></span>
<span class="line"><span>        {element=e;  Left=l;  Right=r; }</span></span>
<span class="line"><span>    Object element;</span></span>
<span class="line"><span>    BinaryNode left;//left subtree</span></span>
<span class="line"><span>    BinaryNode right;//right subtree</span></span>
<span class="line"><span>};</span></span></code></pre></div></details><ul><li id="p-0320a24d6baa">树的存储方法</li><li id="p-7cf1f5ec8690">双亲表示法：记下自己父节点的位置</li></ul><p><img src="`+d+'" alt="第 11 页配图" width="1348" height="226" loading="lazy" decoding="async"></p><ul><li id="p-9a2e151ad00b">左子女—右兄弟表示法：对树从上到下进行重构，然后用二叉树存</li></ul><p><img src="'+o+'" alt="第 11 页配图" width="1348" height="532" loading="lazy" decoding="async"></p><ul><li id="p-abf4668bdcba">将森林转换为二叉树</li><li id="p-98a356b5ad73">把每棵树用左子女—右兄弟表示转化为二叉树，再把所有的根用右链相连</li><li id="p-fb876cd3d437">线索二叉树的实现：2n个链域里真正有用的是n-1个</li></ul><p><img src="'+b+'" alt="第 12 页配图" width="1503" height="754" loading="lazy" decoding="async"></p><p><img src="'+r+'" alt="第 12 页配图" width="1503" height="912" loading="lazy" decoding="async"></p><ul><li id="p-ebc2bdf5e01f">建立中序线索二叉树——在中序遍历的基础上加一个pre指针和一个p指针</li></ul><p><img src="'+h+'" alt="第 12 页配图" width="1348" height="646" loading="lazy" decoding="async"></p><ul><li id="p-a3a0ef8db0f3">哈夫曼树的实现——权大的外结点靠近根，权小的远离根</li></ul><p><img src="'+u+'" alt="第 13 页配图" width="1503" height="1139" loading="lazy" decoding="async"></p><ul><li id="p-1be66fe128a4">AVL的实现——O(logN)复杂度</li><li id="p-9f30c2e5dd11">node——树高之差就是平衡因子</li></ul><p><img src="'+g+`" alt="第 13 页配图" width="1348" height="173" loading="lazy" decoding="async"></p><ul><li id="p-a235dd6bff67">树的实现</li><li id="p-044c751b34f2">查询——同正常二叉搜索树</li><li id="p-586485ad761a">//查找某个元素的算法</li></ul><details class="code-fold" open><summary><span class="code-name">text</span><span>10 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>private BinaryNode find( Comparable x, BinaryNode t ) {</span></span>
<span class="line"><span>    if( t == null )</span></span>
<span class="line"><span>        return null;</span></span>
<span class="line"><span>    if( x.compareTo( t.element ) &lt; 0 )</span></span>
<span class="line"><span>        return find( x, t.left );</span></span>
<span class="line"><span>    else if( x.compareTo( t.element ) &gt; 0 )</span></span>
<span class="line"><span>        return find( x, t.right );</span></span>
<span class="line"><span>    else</span></span>
<span class="line"><span>        return t;//Match</span></span>
<span class="line"><span>}</span></span></code></pre></div></details><ul><li id="p-e4ae0f3599c8">删除——方法与二叉搜索树相同，但是删除后需要调整</li><li id="p-30a871942fd9">插入——旋转 （递归从下向上进行旋转处理，先看子树）</li><li id="p-712718ac4a10">//将数值插入固定位置的算法</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>private BinaryNode insert( Comparable x, BinaryNode t ) {</span></span></code></pre></div><ul><li id="p-bbf1cb3e12df">//先查找一次，如果找到了就不用进行查找</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    if( t == null )</span></span>
<span class="line"><span>        t = new BinaryNode( x, null, null );</span></span>
<span class="line"><span>    else if( x.compareTo( t.element ) &lt; 0 )</span></span>
<span class="line"><span>        t.left = insert( x, t.left );</span></span>
<span class="line"><span>    else if( x.compareTo( t.element ) &gt; 0 )</span></span>
<span class="line"><span>        t.right = insert( x, t.right );</span></span>
<span class="line"><span>    else ;//duplicate; do nothing</span></span>
<span class="line"><span>    return t;</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-8ea19a1ab2b7">插入一个新结点后，需要从插入位置沿通向根的路径回溯，检查各结点左右子树的高度差，如果发现某点高度不平衡则停止回溯</li></ul><p><img src="`+f+'" alt="第 14 页配图" width="1192" height="942" loading="lazy" decoding="async"></p><p><img src="'+m+'" alt="第 14 页配图" width="1192" height="1014" loading="lazy" decoding="async"></p><ul><li id="p-0d838bf3eb1d">m路搜索树和B树的区别</li><li id="p-fa57e3211b61">B树是平衡的m路搜索树</li><li id="p-e2d77db997c1">但是非空B树每个根结点至少有两个子女；所有内节点都至少有m/2(向上取整)个子结点；所有的外节点必须都在同一层</li></ul><p><img src="'+v+'" alt="第 15 页配图" width="1503" height="617" loading="lazy" decoding="async"></p><ul><li id="p-9d17fab04775">节点实现</li></ul><p><img src="'+x+'" alt="第 15 页配图" width="1348" height="220" loading="lazy" decoding="async"></p><p><img src="'+y+'" alt="第 15 页配图" width="1348" height="195" loading="lazy" decoding="async"></p><ul><li id="p-f6fb93c04d89">B树与B+树的区别</li><li id="p-3f5c061a347c">关键码的分布只在叶节点上</li></ul><p><img src="'+k+'" alt="第 15 页配图" width="1503" height="726" loading="lazy" decoding="async"></p><ul><li id="p-558d255b1856">B树的实现</li><li id="p-7891a01156c9">插入：优先插入叶节点，如果满了进行提升变换</li></ul><p><img src="'+w+'" alt="第 16 页配图" width="1348" height="1198" loading="lazy" decoding="async"></p><ul><li id="p-06245b668b87">删除：外部节点；内部节点</li></ul><p><img src="'+C+`" alt="第 16 页配图" width="1348" height="831" loading="lazy" decoding="async"></p><h3 id="h-2f6512f9c1a9-3" tabindex="-1">算法/程序</h3><ul><li id="p-9931a5d2e3da">语法树</li><li id="p-b7f8236eeec8">二叉树的遍历（指的是链表实现的二叉树）</li><li id="p-e66fecbb452c">先序 VLR</li><li id="p-daa36dbe2a37">//递归实现先序遍历</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void PreOrder(BinaryNode&lt;T&gt;* t) {</span></span>
<span class="line"><span>    // preorder traversal of *t.</span></span>
<span class="line"><span>    if(t){</span></span>
<span class="line"><span>        visit(t);</span></span>
<span class="line"><span>        PreOrder(t-&gt;Left);</span></span>
<span class="line"><span>        PreOrder(t-&gt;Right);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-d8e6e83cbe1d">中序 LVR</li><li id="p-8b24995490f7">//递归实现中序遍历</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>template&lt;class T&gt;</span></span>
<span class="line"><span>void InOrder(BinaryNode&lt;T&gt;* t) {</span></span>
<span class="line"><span>    if(t){</span></span>
<span class="line"><span>        InOrder(t-&gt;Left);</span></span>
<span class="line"><span>        visit(t);</span></span>
<span class="line"><span>        InOrder(t-&gt;Right);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-0ad9f3c41c26">后序 LRV</li><li id="p-5ad16f6a03c7">//递归实现后序遍历</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>template&lt;class T&gt;</span></span>
<span class="line"><span>void InOrder(BinaryNode&lt;T&gt;* t) {</span></span>
<span class="line"><span>    if(t){</span></span>
<span class="line"><span>        InOrder(t-&gt;Left);</span></span>
<span class="line"><span>        InOrder(t-&gt;Right);</span></span>
<span class="line"><span>        visit(t);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-d935b624d4c2">广度优先：先处理根节点，再处理靠近的一层的节点——一层一层</li><li id="p-5975a02d79b9">数组实现：</li><li id="p-7a12da4c731d">直接按顺序访问即可</li><li id="p-b260295decf6">链表实现：</li><li id="p-c6dee81a96af">出队列的数据存到输出数组里</li><li id="p-f7daf285f96a">二叉树的建立</li><li id="p-bcf319d3e867">利用中序、先序遍历：从先序得到根节点，再从中序划分左子树和右子树</li></ul><p><img src="`+_+`" alt="第 18 页配图" width="1348" height="420" loading="lazy" decoding="async"></p><ul><li id="p-c844ecec67d4">//是一个递归算法</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>BinaryNode&lt;Type&gt;*void CreateBT (String pres, ins) {</span></span>
<span class="line"><span>    int inpos;</span></span>
<span class="line"><span>    BinaryNode &lt;Type&gt;* temp;//当前二叉树的节点</span></span>
<span class="line"><span>    String prestemp, instemp;</span></span>
<span class="line"><span>    if (pres.length()==0) return NULL;</span></span>
<span class="line"><span>    else {</span></span>
<span class="line"><span>        temp = new BinaryNode;</span></span>
<span class="line"><span>        temp-&gt;element=pres.ch[0];</span></span>
<span class="line"><span>        inpos=0;</span></span></code></pre></div><ul><li id="p-c4f18eea0e37">//从中序遍历中找到根节点的位置，这样子根节点左侧的是左子树，右侧的是右子树</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>        while (ins.ch[inpos]!=temp-&gt;element)</span></span>
<span class="line"><span>            inpos++;</span></span>
<span class="line"><span>        prestemp = pres(1,inpos);//小括号是重载的，将先序遍历字符串的1</span></span></code></pre></div><ul><li id="p-9f748b0de4cd">到inpos取出来，赋给中间变量</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>        instemp= ins(0,inpos-1);</span></span>
<span class="line"><span>        temp-&gt;left = CreateBT(prestemp, instemp);</span></span>
<span class="line"><span>        prestemp=pres(inpos+1, pres.length()-1);</span></span>
<span class="line"><span>        instemp=ins(inpos+1, pres.length()-1);</span></span>
<span class="line"><span>        temp-&gt;right = CreateBT(prestemp, instemp);</span></span>
<span class="line"><span>        return temp;//完成组装返回</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-27f6aeda90ec">后序和中序遍历——先序遍历的树根在头部，而后序遍历串的树根在尾部</li><li id="p-673c760053b8">先序和后序遍历——先序遍历串的第二个位置是左子树(左右子树分界点)，然后我们和后序遍历串结合</li><li id="p-a025d31b9283">树/森林的遍历</li><li id="p-f36688301309">广度优先 BFS（同二叉树）</li><li id="p-5c44cd1f3ba0">深度优先 DFS</li><li id="p-cb1bdec84a61">森林与二叉树的遍历结果一样；树的后根是二叉树的中序</li></ul><h2 id="h-79510ee93237" tabindex="-1">第五章 Hash</h2><h3 id="h-170c2dbdb893-4" tabindex="-1">概念</h3><ul><li id="p-1ba84218d3c4">搜索复杂度为常数复杂度</li><li id="p-f9c2342feebc">散列表冲突问题：H(k1)=H(k2),k1不等于k2</li><li id="p-8a3fae928402">负载因子 a= n/b（n个数装到b个桶里，a&lt;1时碰撞概率小）</li><li id="p-d2fe883a7847">开放定址法：当一个关键字和另一个关键字发生冲突时，使用某种探测技术在Hash表中形成一个探测序列，然后沿着这个探测序列依次查找下去，当碰到一个空的单元时，则插入其中</li><li id="p-c28445dfb87e">！不能直接删除线性表中的数据，应该是标记上删除标记</li><li id="p-b445165a0913">1. 线性探测法：按照线性顺序向后呈环形查找</li><li id="p-b7a16ec8b85b">平均访问次数 = 总访问次数/插入数字的数量</li><li id="p-19b4b3b76893">2. 平方探测：探测序列为离当前1，-1，4，-4...单位且不超过(size/2)^2的循环试探</li><li id="p-7a1d1109f27e">3. 双散列探测：用使用第二个散列函数来放置，如果再次冲突则进行相应探测</li><li id="p-a45e720d0160">再散列：表项数&gt;表的70%，就需要进行再散列</li></ul><p><img src="`+O+'" alt="第 19 页配图" width="1348" height="745" loading="lazy" decoding="async"></p><ul><li id="p-ccbb72fe976b">分离链接法：使用每个位置对应线性表，避免了向下进行顺延</li></ul><p><img src="'+j+`" alt="第 19 页配图" width="1503" height="923" loading="lazy" decoding="async"></p><h2 id="h-91d07a1bc999" tabindex="-1">第六章 priority queue</h2><h3 id="h-170c2dbdb893-5" tabindex="-1">概念</h3><ul><li id="p-525d4b94a75b">优先级队列：0个或者更多元素的集合，每一个元素都有一个优先级或者值，进入队列的时候有优先级，出队列优先出高优先级的</li><li id="p-b57c79c76932">无序线性表实现（链表，插入O(1)，删除O(n)）</li><li id="p-b760b823586a">堆实现</li><li id="p-aa964a0c02aa">最大堆：每个节点值都大于或者等于他的子节点的完全二叉树</li></ul><p id="p-5c507d8d7ec5">（堆一般用完全二叉树存，不过也有其他的，eg.斐波那契堆）</p><h3 id="h-11dd7ef8a80d" tabindex="-1">实现</h3><ul><li id="p-6795b8a4224c">最大优先级队列——用堆实现（可以用矩阵存储）</li></ul><details class="code-fold" open><summary><span class="code-name">text</span><span>17 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>template&lt;class T&gt;class MaxHeap</span></span>
<span class="line"><span>{</span></span>
<span class="line"><span>    public:</span></span>
<span class="line"><span>        MaxHeap(int MaxHeapSize=10);</span></span>
<span class="line"><span>        ~MaxHeap(){delete[]heap;}</span></span>
<span class="line"><span>        int size()const{return CurrentSize;}</span></span>
<span class="line"><span>        T Max(){</span></span>
<span class="line"><span>            if (CurrentSize==0) throw OutOfBounds();</span></span>
<span class="line"><span>            return heap[1];</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>        MaxHeap&lt;T&gt;&amp;insert(const T&amp;x);</span></span>
<span class="line"><span>        MaxHeap&lt;T&gt;&amp; DeleteMax(T&amp; x);</span></span>
<span class="line"><span>        void initialize(T a[], int size,  int ArraySize);</span></span>
<span class="line"><span>    private:</span></span>
<span class="line"><span>        int CurrentSize, MaxSize;</span></span>
<span class="line"><span>        T * heap;</span></span>
<span class="line"><span>}</span></span></code></pre></div></details><ul><li id="p-59c7ebe6b18f">构造：//数组0号位置不用，</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>template&lt;class T&gt; MaxHeap&lt;T&gt;::MaxHeap(int MaxHeapSize) {</span></span>
<span class="line"><span>    MaxSize=MaxHeapSize;</span></span>
<span class="line"><span>    Heap = new T[MaxSize+1];</span></span>
<span class="line"><span>    CurrentSize=0;</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-ecbdbf2000d7">插入、删除</li><li id="p-ca3ccdce8e85">上滤、下滤</li><li id="p-308526edfe6f">最大堆：</li><li id="p-4c453ae84fe6">插入：在数组后面插入后，和其父结点进行比较，如果比父结点大，则交换，一直到不再大于其父结点——O(logN)</li><li id="p-5223ee3908f4">删除：将根删除，将数组最后一个(最后一层最后一个元素)换为根，然后进行比较——O(logN)</li><li id="p-770333149842">初始化：把初始指针指向最后一个节点的父结点(N/2)，对所有的非叶节点进行下滤操作——O(N)</li></ul><h2 id="h-896e6313af79" tabindex="-1">第七章 DisjointSet</h2><h3 id="h-170c2dbdb893-6" tabindex="-1">概念</h3><ul><li id="p-45b4dad02767">并查集功能：合并包含元素a和b的两个等价类为一个等价类；找到包含元素e的等价类</li></ul><h3 id="h-11dd7ef8a80d-2" tabindex="-1">实现</h3><ul><li id="p-a6700d22490e">并查集的物理实现：通过森林实现，双亲表示法存在数组里</li><li id="p-f1f993914f48">！parent数组里根节点为负值（就不用额外开个bool数组了），且绝对值为树高</li></ul><p><img src="`+S+`" alt="第 21 页配图" width="1503" height="931" loading="lazy" decoding="async"></p><ul><li id="p-6afc29c190ee">combine(a,b)——等价于find(a)=i，find(b)=j，i!=j，Union(i,j)</li><li id="p-2551533a5c15">Find——O(h) ，h为树高 ；Union——O(1) 可看出主要是树高限制</li><li id="p-f5c539076f1c">点数原则：结点数少的树挂到结点多的树下面</li><li id="p-8e983bc215ca">高度低的树挂到高度高的树的下面</li><li id="p-28a2802cf374">//并查集的构造方法</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>public DisjSets( int numElements ) {</span></span>
<span class="line"><span>    s = new int [numElements];</span></span>
<span class="line"><span>    for( int i = 0; i &lt; s.length; i++ )</span></span>
<span class="line"><span>        s[i] = -1; //一个根结点</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-7f9d4ddc3797">//并查集的合并</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>public void union( int root1, int root2 ) {</span></span>
<span class="line"><span>    s[root2] = root1;</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-14ee794d552f">//并查集的查找，使用递归完成</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>public int find( int x ) {</span></span>
<span class="line"><span>    if( s[x] &lt; 0 )//这里是-1表示根节点</span></span>
<span class="line"><span>        return x;</span></span>
<span class="line"><span>    else</span></span>
<span class="line"><span>        return find( s[x] );</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-0c252340e94b">Union的实现：</li></ul><p><img src="`+z+'" alt="第 22 页配图" width="1503" height="1195" loading="lazy" decoding="async"></p><h2 id="h-d86df72ce95f" tabindex="-1">第八章 Graphs</h2><h3 id="h-170c2dbdb893-7" tabindex="-1">概念</h3><ul><li id="p-c9deb93c04de">完全图：有向图中每两个顶点都相互指向or无向图中每两个顶点之间都有一条边</li><li id="p-68b4c70aa849">度数：有向图每个点度数为出度+入度；无向图即为顶点连的边数</li><li id="p-db2a29430f32">所有的度数加起来是边的个数的两倍</li><li id="p-ba6be47b1050">连通图：在无向图中，如果如果任意两个顶点是连通的，那么该图是连通的</li><li id="p-5e80f847c9c6">强连通图：在有向图中，有(i,j)就有(j,i)，那么该图是强连通的</li><li id="p-764abab468e9">强连通分量：一个非强连通图的最大强连通子图</li><li id="p-af24e733b1d2">网络：加权连通图和加权连通有向图</li><li id="p-cc39ec3d0ad2">AOV网：用顶点表示活动，用弧表示活动间的优先关系的有向图</li><li id="p-42bd26308bd9">直接前驱/后继：&lt;i,j&gt;是网中一条弧，则i是j的直接前驱，j是i的直接后继前驱/后继：从顶点i-&gt;顶点j有一条有向路径，则称i是j的前驱，j是i的后继</li><li id="p-0afe33f90e65">AOE网：用边表示活动的网络</li><li id="p-e9f1f53b2db6">顶点表示事件，它的入边代表的活动已完成，它的出边 代表的活动可以开始</li><li id="p-3a5eccd06cce">关键路径：具有从开始顶点(源点)-&gt;完成顶点(汇点)的 最长的路径</li><li id="p-4324dc0b1c68">生成树：对一个具有 n 个点的连通图进行遍历，对于遍历后的子图，其包含原图中所有的点且保持图连通，最后的结构一定是一个具有 n-1 条边的树</li><li id="p-8145790c1f14">最小生成树：即最小连通子图（保持联通的最小边数的图）</li><li id="p-01707b1b9109">！并不唯一</li></ul><h3 id="h-11dd7ef8a80d-3" tabindex="-1">实现</h3><ul><li id="p-7657dfd0ca12">邻接矩阵：有边置1；有向图中行作起点</li><li id="p-15e109eeac8b">！节点数很大，边很少的时候不适用于邻接矩阵</li><li id="p-0dc2b327394d">无向图：每个顶点的度数等于矩阵中每一行的和；为对称矩阵</li></ul><p><img src="'+B+'" alt="第 23 页配图" width="1348" height="684" loading="lazy" decoding="async"></p><ul><li id="p-bbd44cebf399">有向图：出度对行求和；入度对列求和</li></ul><p><img src="'+N+'" alt="第 23 页配图" width="1348" height="768" loading="lazy" decoding="async"></p><ul><li id="p-452172a30926">加权图网络：无穷标识没有通路，否则为权重</li></ul><p><img src="'+T+'" alt="第 23 页配图" width="1348" height="548" loading="lazy" decoding="async"></p><ul><li id="p-56886dc1b693">邻接表：当无向图中的边的个数比较少的时候，降低存储需要的空间的量</li></ul><p><img src="'+A+'" alt="第 24 页配图" width="1503" height="992" loading="lazy" decoding="async"></p><ul><li id="p-55ac64d73408">图的遍历：从图中某一顶点出发访问图中其余顶点,且使每个顶点仅被访问一次</li></ul><p><img src="'+L+`" alt="第 24 页配图" width="1503" height="662" loading="lazy" decoding="async"></p><ul><li id="p-602f089f19f9">DFS：</li><li id="p-b70e439eb825">BFS：</li><li id="p-decb016a8f58">贪心求最小生成树</li><li id="p-2566ec69610e">1. Prim：每次加入当前点集最小的边且不构成回路</li><li id="p-8d85cca24e37">2. Kruskal：每次加入所有边里最小的且不构成回路，直到覆盖所有点</li><li id="p-6d05a72b00f6">算法分析：</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    //1. 建立e条边的最小堆：</span></span>
<span class="line"><span>     查邻接矩阵O(N^2)；建堆O(eloge)</span></span>
<span class="line"><span>    //2. 构造最小生成树：</span></span>
<span class="line"><span>     e次出堆修堆O(eloge)；2e次find,O(elogn)；n-1次Union,O(n)</span></span>
<span class="line"><span>总时间：O(eloge+elogn+n^2+n)</span></span></code></pre></div><ul><li id="p-d4d353e19317">最短路径：一个带权图(有向/无向)，如果从顶点v到顶点w的一条路径为(v,v1,v2,…,w)，其路径长度不大于从v到w的所有其它路径的长度，则该路径为从 v 到 w 的最短路径</li><li id="p-cafcea1d9753">1. Dijkstra算法：边上权值为非负情况的从一个结点到其它各结点的最短路径</li><li id="p-c9651eb685a0">2. 边上权值为任意值的单源最短路径</li><li id="p-46f78a863f5e">3. 边上权值为非负情况的所有顶点之间的最短路径</li><li id="p-e611a1973825">AOV网络拓扑排序：有向图G=(V,E),V里结点的线性序列(vi1,vi2,…,vin), 如果满足: 在G中从结点 vi到 vj 有一条路径，则序列中结点 Vi 必先于结点 vj</li><li id="p-f662879e1c57">实现：邻接表来实现数组count存放各顶点的入度（避免每次从头到尾查找入度为0的顶点，建立入度为0的顶点栈，栈顶指针为top，初始化时为-1）</li><li id="p-b45eeb5f5b1c">复杂度：建立链式栈O(n)，每个结点输出一次，每条边被检查一次O(n＋e)，所以为:O(n＋n＋e)</li></ul><p><img src="`+M+'" alt="第 25 页配图" width="1488" height="1551" loading="lazy" decoding="async"></p><p><img src="'+D+'" alt="第 26 页配图" width="1503" height="976" loading="lazy" decoding="async"></p><ul><li id="p-d2d83277a396">AOE网络：用边表示活动的网络(AOE网络, Activity On Edge Network)又称为事件顶点网络</li></ul><h2 id="h-739702b5ef98" tabindex="-1">第九章 Sort</h2><p><img src="'+H+'" alt="第 26 页配图" width="1551" height="741" loading="lazy" decoding="async"></p><p><img src="'+E+`" alt="第 26 页配图" width="1551" height="318" loading="lazy" decoding="async"></p><ul><li id="p-c4cfb2755a7c">稳定性：如果待排序的对象序列中，含有多个关键码值相等的对象，用某种方法排序后，这些对象的相对次序不变的，则是稳定的</li></ul><h3 id="h-d11c656e4d33" tabindex="-1">所有排序算法</h3><p id="p-91adbb0c31bb">1. 秩排序 rank sort</p><details class="code-fold" open><summary><span class="code-name">text</span><span>18 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void Rank(int[] a, int n, int[] r){</span></span>
<span class="line"><span>    r={0};//r全部初始化为0</span></span>
<span class="line"><span>    for(int i=1; i&lt;n; i++){</span></span>
<span class="line"><span>        for(int j=0; j&lt;i; j++){//r记录了在序列中的大小排名</span></span>
<span class="line"><span>            if(a[j]&lt;=a[i])r[i]++;//前面比第i个元素小的</span></span>
<span class="line"><span>            else r[j]++;//后面比第j个元素小的</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>void rankSort(int[] a,int n, int[] r){</span></span>
<span class="line"><span>    for(int i=0; i&lt;n; i++){</span></span>
<span class="line"><span>        while(r[i]!=i){</span></span>
<span class="line"><span>            int t=r[i];</span></span>
<span class="line"><span>            swap(a[i],a[t]);</span></span>
<span class="line"><span>            swap(r[i],r[t]);</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    }//比较次数：n(n-1)/2，移动次数：2n*3</span></span>
<span class="line"><span>}</span></span></code></pre></div></details><p id="p-ac13644d61d6">2. 堆排序 ——从小到大排序，所以一开始建立最大堆，最后调整为最小堆</p><details class="code-fold" open><summary><span class="code-name">text</span><span>22 行</span><span class="code-toggle"><span>收起</span><span>展开</span></span></summary><label class="code-wrap"><input type="checkbox" checked>自动换行</label><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>//N个元素建堆O(N) + N次修堆O(NlogN)</span></span>
<span class="line"><span>void heapSort(int[] a){</span></span>
<span class="line"><span>    for(int i=len/2; i&gt;=0; i--){</span></span>
<span class="line"><span>        percDown(a, i, len); //初始堆为最大堆</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    for(int i=len; i&gt;0; i--){</span></span>
<span class="line"><span>        swapReferences(a, 0, i);</span></span>
<span class="line"><span>        percDown(a, 0, i-1);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>void percDown(int[] a, int i, int n){</span></span>
<span class="line"><span>    int child;</span></span>
<span class="line"><span>    int tmp;</span></span>
<span class="line"><span>    for(tmp=a[i]; leftchild(i)&lt;n; i= child){</span></span>
<span class="line"><span>        child = leftchild(i);</span></span>
<span class="line"><span>        if(child != n-1 &amp;&amp; a[child]&lt;a[child+1]) child++;</span></span>
<span class="line"><span>        if(tmp&lt;a[child]) a[i]=a[child];</span></span>
<span class="line"><span>        else break;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    a[i]=tmp;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>int leftchild(int i){return 2*i+1;}</span></span></code></pre></div></details><p id="p-9301b70f9eb2">3. 快排序</p><p id="p-c3b1b5dda5c0">4. 归并排序 merge——分治法</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>**合并趟数log2n,每趟比较n次，所以为O(nlog2n)</span></span></code></pre></div><p id="p-389c1bc5b8cb">5. 冒泡排序 bubble</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void bubbleSort(int[] a, int n){</span></span>
<span class="line"><span>    for(int i=n;i&gt;1;i++){</span></span>
<span class="line"><span>        for(int j=0;j&lt;i-1;j++){ //Bubble：把最大元素移到最右端</span></span>
<span class="line"><span>            if(a[i]&gt;a[i+1])swap(a[i],a[i+1]);</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    //比较次数：n(n-1)/2</span></span>
<span class="line"><span>}</span></span></code></pre></div><p id="p-3cd6952f0b0c">6. 插入排序</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void selectionSort(int[] a, int n){</span></span>
<span class="line"><span>    for(int size=n; size&gt;1; size--){</span></span>
<span class="line"><span>        int j=Max(a,size); //Max 比较次数为size-1</span></span>
<span class="line"><span>        swap(a[j],a[size-1]);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    //比较次数：n(n-1)/2，移动次数 (n-1)*3</span></span>
<span class="line"><span>}</span></span></code></pre></div><p id="p-98ebf18ff146">7. 选择排序</p><p id="p-6cd542a0cfc3">8. 希尔排序 （先将整个待排序的记录序列分割成为若干子序列分别进行直接插入排序，待整个序</p><ul><li id="p-dcddaa8cdc4c">列中的记录&quot;基本有序&quot;时，再对全体记录进行依次直接插入排序）</li></ul><p id="p-99dff7c87d7d">流程: 自行定义gap，在组内先进行插入排序，再不断gap/2</p><p id="p-9a2a4ce28061">结论: 平均比较次数与移动次数大约n1.3左右</p><p id="p-6311d5fda5cb">9. 基数排序 radix</p><ul><li id="p-a18f87047efc">将整数按位数切割成不同的数字，然后按每个位数分别比较</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>**用链表实现**</span></span></code></pre></div>`,192)])])}const Z=a(I,[["render",P]]);export{K as __pageData,Z as default};
