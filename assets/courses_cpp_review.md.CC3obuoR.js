import{K as a,d as n,e as p,L as i}from"./chunks/framework.C3N6HCox.js";const r=JSON.parse('{"title":"C++ 期末复习 · 面向往年卷","description":"","frontmatter":{"title":"C++ 期末复习 · 面向往年卷","noteId":"cpp-review-nju"},"headers":[],"relativePath":"courses/cpp/review.md","filePath":"courses/cpp/review.md"}'),l={name:"courses/cpp/review.md"};function e(t,s,c,d,o,b){return n(),p("div",null,[...s[0]||(s[0]=[i(`<p id="p-186cc1535545">program = data structure + algorithm (computation+control flow)</p><h2 id="h-439efe9289c1" tabindex="-1">简答题</h2><p id="p-9482f6848f60">语言设计相关</p><ul><li id="p-c6b2c31cb06d">C++程序设计语言的设计理念</li><li id="p-54e172c57075">效率、实用性优于艺术性严谨性，要相信程序员</li><li id="p-eacb630f1ad8">允许一个有用的特征比防止各种错误使用更重要</li><li id="p-93f829447517">你不用的就不用为此付出代价 What you don&#39;t use, you don&#39;t pay for</li><li id="p-1cd5fd12767b">你用的就不可能自己手写出更好的 What you do use, you couldn&#39;t hand</li><li id="p-b9b6092d0cd5">C++与C的关系，以及C++与C混合编程的注意事项</li><li id="p-c12e297e625d">C++是C的超集：</li><li id="p-bcdc021c31be">C++完全包含C语言成分，支持C所支持的全部编程技巧，并加入了OOP的完全支持</li><li id="p-7274a15d6e5d">任何C程序都能被C++用基本相同的方法编写，并具备基本相同的运行效率和时空开销</li><li id="p-9d590d2b098f">C++引入了重载、inline、异常处理等功能，还添加了OOP，对C中功能进行扩充</li><li id="p-337d1004e4d9">why is C still necessary</li><li id="p-d5759c641c53">开发效率低，运行效率高</li><li id="p-52141620ad37">why is C++ still necessary</li><li id="p-b0556c29f065">有效使用硬件和管理高复杂性的应用程序</li><li id="p-614b959620c8">要注意的问题：</li><li id="p-00f4dabc8965">名变换：调用C语言库里的函数时要附加extern C 关键字，按照C语言的方式编译链接，限制C++编译器做name mangling，确保产生兼容的obj文件</li><li id="p-ffbb07f785d9">静态初始化：C++静态类对象和定义在全局/命名空间/文件体中的类对象的构造函数通常在main执行前就被调用，尽可能要使用C++写main</li><li id="p-6b0fb54bb278">内存动态分配：new和delete调用C++的库，而malloc和free调用C的库，要匹配使用</li><li id="p-943d07b779d8">数据结构兼容：即要限制在C编译的数据结构范围内(eg. C++不能有虚函数) OO相关：C是结构化编程语言，因此不应该有class等面向对象的关键字；</li><li id="p-b2d3bcdeebb7">也不应该重载函数</li><li id="p-ece0690e2474">结构化程序设计的缺点和OO的优点</li><li id="p-9e9b5b89594c">缺点：</li><li id="p-19e20c31b5f0">数据与操作分离，代码可读性差，难以理解;</li><li id="p-572ef557e8b9">代码重用性差</li><li id="p-d81b99d8dcc0">OO的优点：提高开发效率和软件质量</li><li id="p-7ead24cc1814">更高层次的抽象</li><li id="p-a770a9d053ce">数据封装</li><li id="p-5631cdf88db5">更好地模块化支持</li><li id="p-d81ada712d9b">软件复用</li><li id="p-3dc5604a6660">对需求变更有更好的适应性</li><li id="p-849e9cd1d853">结构化程序设计的基本控制结构有哪几种？</li><li id="p-9952da416eda">顺序、循环、条件</li><li id="p-d2cd0725d26f">OO设计的主要特点，为什么要采用OO</li><li id="p-c8da2f1c2e3e">主要特点：封装、继承、多态；通过消息传递实现程序运转</li><li id="p-b9fbb8ede4cb">原因：</li><li id="p-8636ea66f9af">良好的封装保护数据——隐藏细节；减少耦合；提高复用</li><li id="p-d08ca9fad6a2">谁能拥有这些数据？——类成员函数（函数和数据封装在一起）设置逻辑上的访问权限——类访问修饰符</li><li id="p-53c00ec59e90">private/public/protected</li><li id="p-08c422cae7b0">在编译时控制不同权限的变量的地址的获得</li><li id="p-ab5dc123c0c6">继承和多态抵消基于对象带来的负面影响——继承不变的部分，多态降低变化部分的副作用，提高修改效率</li><li id="p-7f91dc1f363a">什么是ADT？</li><li id="p-f561538ec44c">abstract data type，用于指定逻辑特性而不指定实现细节的数据结构</li><li id="p-a68c9e814b71">包含一个数学模型以及定义在此数学模型上的一组操作，需要通过固有数据类型(编程语言中已实现的数据类型)来实现</li><li id="p-a4723d25cec1">C++设计类是依附于什么原则将我们定义的成员函数定义为纯虚/虚/非虚函数</li><li id="p-24378d63a43b">纯虚函数：只有函数接口会被继承；子类必须继承函数接口；（必须）提供实现代码</li><li id="p-1c18c947ae52">有纯虚函数的类叫做抽象类。它不能用于创建对象，而只能用于为派生类提供框架；派生类提供抽象基类的所有成员函数的实现。</li><li id="p-432c4effe281">虚函数：函数接口及缺省实现代码都会被继承；子类必须继承函数接口；可以继承缺省实现代码</li><li id="p-b4606fcfad5f">非虚函数：函数接口和其实现代码都会被继承；必须同时继承接口和实现代码</li><li id="p-c57607a35ff8">请给出你认为最有价值的C++程序设计应该遵守的5条原则，并分析其意义</li><li id="p-c86cf8f2c5c7">Guard against potential ambiguity ：应避免设置模棱两可的继承关系，使用虚继承来解决菱形继承问题</li><li id="p-e8738ccbef7a">Never treat arrays polymorphically ：数组不支持虚功能，不应试图将数组视为基类的多态类型</li><li id="p-c22cfdb8f02f">Make non-leaf classes abstract：非叶子类通常是设计中的基类，定义了其他类应实现的接口；应将这类类设为抽象类，从而不允许直接实例化，强制派生类实现其接口</li><li id="p-e8385cce4d0d">Strive for exception-safe code：编写异常安全的代码可以确保在异常发生时程序仍能保持一致状态，防止内存泄漏和资源损坏</li><li id="p-af3300035a62">“RAII”： resources acquisition is initialization，通过在构造时获取资源，在析构时释放资源，避免了手动管理内存和其他资源带来的复杂性。</li><li id="p-2edf3ae24afa">Use destructor to prevent resource leaks：使用析构函数确保当对象超出作用域时，自动释放与对象关联的资源</li><li id="p-ccb901e430f9">use const whenever possible</li><li id="p-6a0fa05c9fe6">declaration before use：变量和函数的声明应当在其首次使用之前，确保编译器能够识别它们的类型</li></ul><p id="p-7f321360951f">语言语法相关</p><p id="p-10e045a7b887">结构化</p><ul><li id="p-b4ba2d18538d">影响表达式的值的因素有哪些？</li><li id="p-7606c239f09a">表达式：操作数、操作符、标点符号组成的序列，表示一个计算过程</li><li id="p-33148c66cb2e">优先级：指表达式在不同级计算时的优先计算顺序 a+b*c</li><li id="p-54d52c86a4ff">结合性：在同级计算时的优先计算顺序 a+b-c</li><li id="p-edff8406bed5">求值次序 (a+b)*(a-b)</li><li id="p-7e3b1fec28e7">类型转换 int x,float y,x*y</li><li id="p-49b0c8790672">什么是引用？主要作用是什么？什么时候需要把一个函数的返回值类型定义为引用类型？如果随意将函数的返回值类型定义为引用类型会有什么危害？</li><li id="p-451d30c777a3">概念：为一块已有的内存空间取一个别名</li><li id="p-d60b818d44cf">作用：避免耗费资源，提高访问效率。</li><li id="p-73b2143c9d34">主要用于函数参数传递和动态变量命名；返回对象本身</li><li id="p-a4d0233310bf">危害：如果函数返回值的类型是引用或指针类型，不应该把局部量或局部量的地址作为返回值。</li><li id="p-28fae695580c">引用类型与指针类型相比的优势在哪里？</li><li id="p-2d7ce40ec78a">引用是采用直接访问形式，指针则采用间接访问形式——效率高;</li><li id="p-c019af595293">引用与被引用变量共享内存，而指针有自己的内存空间——内存占用少;</li><li id="p-996904ea7bfe">在作为函数参数类型时，引用类型参数的实参是一个变量，而指针类型参数的实参是一个变量的地址——代码可读性好;</li><li id="p-d45f7ce408ef">引用类型一旦定义后不能改变，而指针变量定义后可以指向其他同类型的变量——安全；</li><li id="p-4d21cda3119c">大多数编译程序往往把引用类型作为指针类型来实现，它对使用者而言是透明的；</li><li id="p-bc33a03a4e07">inline函数的作用？随意使用可能导致的问题？阐述合理使用的建议</li><li id="p-a33067b0daa8">inline function告诉编译器在所有的函数调用处直接展开函数体，而不进行函数调用的压栈操作等，这种技术也被称为内联展开</li><li id="p-71e0493e560d">作用：</li><li id="p-aba2fc7cf3e4">提高程序的可读性；提高程序的运行效率；可以弥补宏定义不能进行类型检查的缺陷</li><li id="p-65b591b9de81">导致的问题：</li><li id="p-c46ef00db06a">增大目标代码，因为在调用时，必须在调用该函数的每个文本文件中定义；</li><li id="p-e7dc1e21d014">病态换页；降低指令快取装置的命中率</li><li id="p-98f7c0340484">建议：</li><li id="p-eb183876c383">仅对使用频率较高的小段代码使用内联；</li><li id="p-17862666e3e2">在内联函数中不能含有负复杂的结构控制语句，如switch、while等；</li><li id="p-df6b9c07cfb6">递归函数不能用来做内联函数；</li><li id="p-21b182cf0d3d">将内联函数的定义放到头文件中（保证在每个文件中都能看到内联函数的定义）；</li><li id="p-1b4f52f2d069">给出C++中关键字const的几种使用方法，并给出实例</li><li id="p-c014753d1ae6">const可以用来修饰数据类型，指针，函数，对象等</li><li id="p-bb7374002e39">修饰数据类型时，表明该数据类型在程序运行的过程中，值不应当被改变；并且声明的时候就必须进行初始化</li></ul><p id="p-ba7025d04003">修饰指针时，有3种不同的用法：“指针常量，常量指针，常量指针常量”修饰函数时，有2种不同的用法：“Type f() const{}，Type f(const T &amp; t){}”；前者表示告诉编译器不会修改常量值；后者指不修改传递的常量参数修饰对象时，主要是修饰对象中成员变量；应当在构造函数中使用成员初始化表来对常量成员变量进行初始化（在类的成员变量声明时，不应该初始化变量的值）</p><ul><li id="p-1d3c0108ce1d">struct和union有何区别？</li><li id="p-c348d8efd25c">union 是一种特殊的数据结构，它允许在相同的内存位置存储不同的数据类型。</li><li id="p-3bd8f84a6d9e">union 的大小是其成员中最大的成员的大小。其核心思想就是共享内存。如果某一组合体最近被写入为某一个成员变量的类型，那么就只能按这一类型读取，否则会出现未定义行为。</li><li id="p-10dd0227c442">struct 是一种用户自定义的数据类型，它可以包含不同类型的数据成员。和</li><li id="p-c6a36ed21602">class 一样，struct 也是类关键词。但 struct 的默认访问权限（成员访问和基类访问）是 public ，而 class 的默认访问权限是 private 。除此之外，struct和 class 在 C++ 中是相同的。</li><li id="p-eb301c6fa0a2">区别：</li><li id="p-3fc686f789d4">在任何同一时刻, union中只存放了一个被选中的成员（所有成员共用一块地址空间）, 而结构的所有成员都存在（不同成员的存放地址不同）</li><li id="p-a4442345a543">对于union的不同成员赋值, 将会对其它成员重写, 原来成员的值就不存在了, 而对于结构的不同成员赋值是互不影响的。</li><li id="p-a05b040980fd">struct的内存大小可能比所有成员之和要大：struct存在alignment 地址对齐 (结构体里存在padding填充 “11001100”——“烫”)</li><li id="p-ce6c5b29c643">函数副作用的危害是什么，以及如何消除？</li><li id="p-927fc8ef6f9e">函数副作用是指在函数执行过程中，除了返回值之外，对外部状态造成的任何影响(修改全局变量、改变参数值（如果是引用或指针）、对文件进行读写、发起网络请求等)</li><li id="p-fead3fda0b19">危害</li><li id="p-67447fa3b04b">不可预测性：副作用使得函数的行为变得不可预测，尤其当函数依赖于或修改全局状态时，可能导致难以调试的错误</li><li id="p-611fc1affd90">可复用性降低：存在副作用的函数通常无法独立使用，因为它们依赖于外部状态，降低了代码的复用性和模块化水平</li><li id="p-7990ab313cff">并发问题：在多线程环境中，副作用可能导致数据竞争和资源争用，增加了死锁和不一致状态的风险</li><li id="p-ea82c9702cdc">测试和维护困难：具有副作用的函数更难单元测试，因为需要设置和恢复外部状态，增加了测试的复杂性。</li><li id="p-af3b8231c872">如何避免</li><li id="p-df8ab30b425d">限制全局状态的使用：尽量避免在函数中使用全局变量，可以将需要的数据作为参数传递，这样函数的行为更容易追踪和理解。</li><li id="p-3e306ca3624e">使用返回值代替修改参数：避免在函数内部修改传入的参数，尤其是通过引用或指针。这有助于保持函数的简洁性和可预测性。</li><li id="p-612cd23ee908">常量指针</li><li id="p-dbd642ed8a36">静态全局变量的作用是什么？</li><li id="p-5802eb72bc55">静态全局变量在程序的整个运行期间保持有效，直至程序结束。它们在程序开始执行时被初始化，直到程序结束时才释放内存。仅限于定义它们的文件，其他文件无法访问这些变量，即使它们是全局变量。</li><li id="p-a934f265ddf9">数据隐藏：静态全局变量可以防止名称冲突和数据泄露，因为它们的作用域局限于其定义的文件，使得变量与其他文件中的同名变量不冲突</li><li id="p-34a2515de2e9">状态保留/值可靠：可以用来在函数之间保留状态。静态全局变量允许多个函数共享状态，而不必显式地传递参数</li><li id="p-769eaa4087c5">资源管理：可以在函数或模块之间安全地共享资源，如缓冲区、计数器等，便于管理便利性：在模块化程序设计中，可以简化复杂模块的状态管理，使代码更加清晰易懂</li><li id="p-d3a02fd1adb7">为什么要引入模板函数？</li><li id="p-910eb77bb884">泛型编程其他方法的缺点：</li><li id="p-8f8a5d2ce135">宏实现的缺陷：只能实现简单的功能;没有类型检查;重复计算</li><li id="p-f9ccda2533b0">函数重载的缺陷：需要定义的重载函数太多；定义不全</li><li id="p-57bd8f0479cb">函数指针的缺陷：需要定义额外参数; 大量指针运算; 实现复杂; 可读性差</li><li id="p-c3a750323cdd">模板是 C++ 中的一种泛型编程工具，它允许我们编写通用代码，以便在不同的数据类型上使用</li><li id="p-0bf832a6c86e">模板的基本思想是将类型参数化，使得可以在编译前指定类型，并由编译器自动生成实际代码</li><li id="p-d0847404ddd5">还可以用来实现元编程meta programming(编译时静态生成代码)</li><li id="p-f242a25ff893">为什么要引入异常处理机制？</li><li id="p-e157d345bb31">往往发现异常之处与处理异常之处不一致</li><li id="p-16f842d775c4">如果使用函数参数传递异常信号，程序结构不清楚；避免了不断上交现场信息</li><li id="p-1005dba4b398">简述右值引用与左值引用的异同点</li><li id="p-0a95419b0862">左值引用是指向一个可被修改的对象的引用，通常指向一个具名变量；常用于函数参数，传递大的对象（如类对象）以避免拷贝，提高性能</li><li id="p-0eb8ae35127f">右值引用是指向一个临时对象（右值）的引用，通常指向不具名的临时值；常用于移动构造函数和移动赋值运算符，以高效地管理资源（如内存、文件句柄等）</li><li id="p-873b02d91653">共同点</li><li id="p-2cb2cd6449ab">引用类型：两者都是引用，用于引用对象而不是值</li><li id="p-52c00f070c56">提高性能：两者都可以用于提高程序性能，避免不必要的拷贝</li><li id="p-aaba753ee757">基本语法相似：都可以用于定义引用类型，但语法符号不同</li><li id="p-ddcfec133c31">函数返回多种类型的值的方法——typesafe</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>tuple</span></span>
<span class="line"><span>std::optional&lt;&gt;</span></span></code></pre></div><ul><li id="p-a7944d7c8c4d">any ：void *的基础上进行了typesafe</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>std:: variant &lt;int, float, string&gt; v ：union with typesafe</span></span></code></pre></div><p id="p-8bb7518fd765">OO</p><ul><li id="p-7f21cfc48c6d">C++ compiler赋予一个空类哪些成员函数？class Empty{};</li><li id="p-060d5ac74a54">构造函数，析构函数</li><li id="p-c779b9cb63eb">拷贝赋值运算符，拷贝构造函数</li><li id="p-bc3abfab6871">取址运算符重载函数</li><li id="p-879c1f5ddc24">移动赋值运算符，移动构造函数</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    Empty();</span></span>
<span class="line"><span>    ~Empty();</span></span>
<span class="line"><span>    Empty(const Empty&amp;);</span></span>
<span class="line"><span>    Empty&amp; operator=(const Empty&amp;);</span></span>
<span class="line"><span>    Empty* operator&amp;();</span></span>
<span class="line"><span>    const Empty* operator&amp;() const;</span></span></code></pre></div><ul><li id="p-b9945e499e9c">在C++中重用一段代码有哪两种方法？分别有什么特点？</li><li id="p-995cf20a9c45">inline</li><li id="p-49f1e2b9d18b">继承</li><li id="p-b1695c156f55">什么是静态绑定和动态绑定？</li><li id="p-161c30070deb">静态绑定/前期绑定：通过模板实现的多态</li><li id="p-5cec439bdb2e">发生在编译时刻，依据对象的静态类型进行，效率高，但灵活性差</li><li id="p-0bfd70358031">常常用于非虚函数的调用</li><li id="p-130dcf2ab364">动态绑定/后期绑定：通过继承实现的多态</li><li id="p-bf7cf6671597">发生在运行时刻，依据对象的实际类型动态进行，灵活性高，但效率低常常用于通过基类指针或引用调用虚函数时</li><li id="p-917f00146504">C++中默认为前期绑定，后期绑定需显式地指出</li><li id="p-8134eba66d3c">多态的作用是什么？举例说明C++多态的几种表现方式？有哪些实现多态的方式？</li><li id="p-a65f544cced7">多态：同一论域中一个元素可有多种解释</li><li id="p-7ed94e01d047">多态的表现方式：</li><li id="p-dfb47324da4e">虚函数、函数重载、操作符重载、模板、继承、函数指针</li><li id="p-7ad6305bbe0c">可分为四类：重载多态、强制多态、包含多态和参数多态</li><li id="p-71e0493e560d-2">作用：</li><li id="p-5cae82deb7e6">提高语言的灵活性;</li><li id="p-e8dd06e88865">实现高层软件的复用</li><li id="p-1cb7b9070a4f">实现方式</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>template</span></span></code></pre></div><ul><li id="p-a0c3d7124d11">Overloading ：有同名但参数不同的函数，与继承无关</li><li id="p-a46be55d9e1c">Overriding ：子类有与父类同名且参数相同的函数，在类继承中出现</li><li id="p-a712c1c33797">操作符重载：通过定义相关操作符的具体操作（即操作符重载函数），让自定义类的对象可以像普通内置类型的变量一样进行运算</li><li id="p-fefacd56220b">如何利用析构函数防止内存漏洞？请给出auto_ptr的基本定义、实现，及应用实例</li><li id="p-9df46b70924e">对象消亡时，在系统收回他所占的存储空间之前，系统将自动调用析构函数。一般情况下不需要定义析构函数，但是如果对象在创建后申请了一些资源（指针成员指向的空间）并且没有归还这些资源，则应定义析构函数来在对象消亡时归还对象申请的资源</li><li id="p-baedfb43ef68">auto_ptr:</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>//当一个程序有很多出口时，没有全局的garbage collection，每次new资源时都</span></span></code></pre></div><ul><li id="p-f807a2eb31ee">wrap成栈上资源的初始化</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>template&lt;T&gt;</span></span>
<span class="line"><span>class autoptr{</span></span>
<span class="line"><span>    T* ptr;</span></span>
<span class="line"><span>  public:</span></span>
<span class="line"><span>    autoptr(T* p):ptr(p);</span></span>
<span class="line"><span>    ~autoptr(){delete ptr;}</span></span>
<span class="line"><span>};</span></span></code></pre></div><ul><li id="p-f62d1c126a47">如何利用-&gt;操作符重载将堆上对象封装在栈上的自定义对象里，实现RAII？</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class A{</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    void f();</span></span>
<span class="line"><span>    int g(double);</span></span>
<span class="line"><span>    void h(char);</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>class AWrapper{</span></span>
<span class="line"><span>    A* p;</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    AWrapper(A *p){ this-&gt;p = p;}</span></span>
<span class="line"><span>    ~AWrapper(){ delete p;}</span></span>
<span class="line"><span>    A* operator-&gt;(){ return p;}</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>void test(){</span></span>
<span class="line"><span>    AWrapper p(new A);</span></span>
<span class="line"><span>    p-&gt;f();</span></span>
<span class="line"><span>    p-&gt;g(1.1);</span></span>
<span class="line"><span>    p-&gt;h(&#39;A&#39;)</span></span>
<span class="line"><span>}//在 test 退出时，A 对象会自动释放</span></span></code></pre></div><ul><li id="p-ffc5cbcfb98c">什么是纯虚函数、虚函数和非虚函数？合理定义这三种成员函数应该遵循的基本原则？给出一个实例</li><li id="p-f7041d44f7ed">纯虚函数：只给出函数声明而没有给出函数实现的虚成员函数；形式为在虚函数后加</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>= 0</span></span></code></pre></div><ul><li id="p-5a7dbb9541ca">虚函数：即在成员函数前加关键字virtual 来标志</li><li id="p-af7ee2c35659">类的成员函数才可以是虚函数</li><li id="p-50cbcaf988c2">静态成员函数、内联成员函数、构造函数不能是虚函数</li><li id="p-53d123e05b0c">析构函数可以（往往）是虚函数</li><li id="p-aa25899faed9">非虚函数：即一般的成员函数</li><li id="p-595523b0dbf0">如果虚函数是有效的，为什么不把所有函数都设为虚函数？</li><li id="p-47747fdda85b">虚函数是有代价的，由于每个虚函数的对象都要维护一个虚函数表，因此在使用虚函数的时</li><li id="p-45b1d936b01a">候都会产生一定的系统开销，这是没有必要的</li><li id="p-3c206b35e6f0">继承层次中为什么基类析构函数是虚函数？</li><li id="p-94f341c44088">编译器总是根据类型来调用类成员函数；一个派生类的指针可以安全地转化为一个基类的指针</li><li id="p-53990b7c55c4">这样删除一个基类的指针的时候，C++不管这个指针指向一个基类对象还是一个派生类的对象，调用的都是基类的析构函数而不是派生类的</li><li id="p-e1b4b67c4871">如果依赖于派生类的析构函数的代码来释放资源，而没有重载析构函数，那么会有资源泄漏。</li><li id="p-1aed1b67fb5a">为什么构造函数不能是虚函数？</li><li id="p-6f91b74fa4e5">虚函数采用一种虚调用的方法。虚调用是一种可以在只有部分信息的情况下工作的机制。如果创建一个对象，则需要知道对象的准确类型。</li><li id="p-92dc8dbe932d">构造函数的目的是在对象创建时完成初始化，而不是在运行时决定调用哪个构造函数。</li><li id="p-afd34785058c">在对象的构造过程中，虚函数表尚未建立，即使构造函数被声明为虚的，编译器也无法在构造过程中正确调用虚函数</li><li id="p-30b72cf6b5d8">继承与虚继承的区别？</li><li id="p-1688eee68158">继承：一个类可以继承另一个类的属性和方法；与内嵌类在内存上相同，区别在与基类在逻辑上可以表示派生类</li><li id="p-060febd40775">虚继承 &quot;has a&quot;：用指针指向基类对象，而不是直接拷贝到派生类</li><li id="p-0b64d9cbc546">用于解决多重继承中出现的菱形继承问题，即当一个类从两个基类分别继承自同一个基类时，会导致重复继承的问题。</li><li id="p-d67af193f1a1">通过在基类前加上 virtual 关键字，可以虚继承该基类，以确保只存在一个基类的实例；在派生类中只存在一个基类指针，所有的继承者共享同一个基类部分。</li><li id="p-4f7e3ae74bea">有虚函数是否就一定是动态绑定？</li><li id="p-3fa0aeacb2db">不一定：</li><li id="p-7f82a833a6f1">非虚继承：如果在类设计中，某个类的虚函数实际上没有通过基类的指针或引用调用，而是通过派生类直接调用，则会导致静态绑定。</li><li id="p-3ef0b6b625a4">静态上下文中的调用：如果在编译时能够确定对象的类型，编译器可以进行静态绑定(直接通过对象名调用虚函数，或在明确的对象上下文中调用虚函数)</li><li id="p-6569997fa7ee">后期绑定的实现方法</li><li id="p-8e801bae8872">创建一个虚函数表，记录所有虚函数入口的地址</li><li id="p-d3851dbea141">在类基地址前存上虚函数表的指针</li><li id="p-ea41ef81ea6b">请分析OO中引入构造函数机制的原因，并举例说明给出控制一个类创建实例个数的手段</li><li id="p-e92f56775395">原因：成员初始化的需要</li><li id="p-f18889637ad1">类的封装性：由于访问权限控制，一部分数据是不能让外界访问的，通常不能直接赋值，所以初始化类的成员变量应该有类的成员函数来完成</li><li id="p-95d820757ecd">若使用普通成员函数，一方面需要显式地调用，使用不便，另一方面可能导致未调用初始化函数就使用对象，不安全</li><li id="p-bc38dfe2dfd9">在构造对象实例时，希望由系统自动调用，而不是人为的去调用，同时根据类的唯一性和对象的多样性，则使用类名作为构造函数的名字</li><li id="p-f63155eee63b">可以利用静态成员可以被所有该类的对象所共享的性质来控制该类创建实例的个数</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class singleton{</span></span>
<span class="line"><span>protected:</span></span>
<span class="line"><span>    singleton(){ }</span></span>
<span class="line"><span>    singleton(const singleton &amp;);</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    static singleton * instance(){</span></span>
<span class="line"><span>        return m_num == 0? m_instance = new singleton:</span></span>
<span class="line"><span>        m_instance;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    static void destroy() {</span></span>
<span class="line"><span>        delete m_instance;</span></span>
<span class="line"><span>        m_instance = NULL;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>private:</span></span>
<span class="line"><span>    static singleton * m_instance;</span></span>
<span class="line"><span>    Static int m_num;</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>singleton * singleton ::m_instance= NULL;</span></span></code></pre></div><ul><li id="p-8c354e119eb2">一个类中是否必须有用户定义的构造函数？如果没有，如何对创建的对象初始化？</li><li id="p-fc24df7bb370">一个类用户可以不定义构造函数，这时系统自动提供一个默认的构造函数，并可用该构造函数对创建的对象初始化</li><li id="p-e896e89610b7">请说明new、delete、malloc、free分别在C++程序中的作用和使用场合，及他们的不同之处</li><li id="p-f590504b8d69">malloc/free是C/C++标准库函数，new/delete是C++运算符；他们都可以用于动态申请和释放内存</li><li id="p-b682b2af23fe">对于内置类型数据而言：malloc申请内存的时候要制定分配内存的字节数，而且不会做初始化；new申请的时候有默认的初始化，同时可以指定初始化；</li><li id="p-b2bd21bc6b34">对于类类型的对象而言：对象在创建的时候要自动执行构造函数，消亡之前要调用析构函数。由于malloc/free是库函数而不是运算符，不在编译器控制之内，不能把执行构造函数和析构函数的任务强加给它，因此，C++还需要new/delete。</li><li id="p-a96a7cd47cc5">new/delete重载的意义是什么？</li><li id="p-72135af755db">频繁调用系统的存储管理，影响效率</li><li id="p-0c73e3c58f0b">程序自身管理内存，提高效率</li><li id="p-729f2cf688d2">为什么要实现两个版本的下标运算符重载？</li><li id="p-b1620bf704a7">一般有 const 需要的类都应该这样重载下标运算符：一个返回普通引用，另一个是类的常量成员并且返回常量。</li><li id="p-9c3e9137b9db">一般来说，通常会实现常量版本和非常量版本</li><li id="p-41b4b954c1d9">提供不同的访问权限</li><li id="p-23db81233444">非常量版本：允许对对象的数据进行读写操作。它通常被用来修改对象的私有成员或容器中的数据。</li><li id="p-4c19666bb6ae">常量版本：只能读取数据，不能修改对象的状态。它主要用于访问常量对象，确保调用者在尝试使用该运算符时不会意外改变对象的内容。</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class string{</span></span>
<span class="line"><span>    char *p;</span></span>
<span class="line"><span>  public:</span></span>
<span class="line"><span>    string(char *p1)</span></span>
<span class="line"><span>    char&amp; operator [](int i)const{return p(i);}</span></span>
<span class="line"><span>    virtual ~string(){delete[] p;}</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>string s(&quot;abcd&quot;);</span></span>
<span class="line"><span>s[2]=&#39;b&#39;;</span></span>
<span class="line"><span>const string cs(&quot;const&quot;);</span></span></code></pre></div><ul><li id="p-fd591cebb3f8">cs[0]=&#39;D&#39;; //这里能够调用操作符重载并且通过编译，但是显然违反了const的定义</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class string{</span></span>
<span class="line"><span>    ...</span></span>
<span class="line"><span>    char&amp; operator [](int i){return p[i];}</span></span>
<span class="line"><span>    const char operator [](int i) const{return p[i];}//const其实改</span></span></code></pre></div><ul><li id="p-1719955788d0">变了隐藏的参数列表，所以可以重载</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>};</span></span>
<span class="line"><span>const string cs(&quot;const&quot;);//这里调用的是第二个重载函数（参数匹配）</span></span>
<span class="line"><span>cs[0]=&#39;D&#39;;//这里就会编译失败</span></span></code></pre></div><ul><li id="p-585159ebce7c">const成员函数隐式修改了参数：</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void  show() const;</span></span></code></pre></div><ul><li id="p-d613d5e56794">//其实是转换成隐藏参数的类型，如下</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void  show(const A*, const this);</span></span></code></pre></div><ul><li id="p-d313cd594094">在类的多层次继承结构中，类之间的哪些函数是按作用域规则处理的，哪些是按多态性规则处理的？</li><li id="p-f545329ca073">一般成员函数是按作用域规则处理的</li><li id="p-280fcb6e695e">虚函数是按多态性规则中的动态绑定处理的</li><li id="p-06b169c11c2c">拷贝构造函数有几个参数？有类型转换的作用吗？调用拷贝构造函数的场景有哪些？什么时候要自定义？</li><li id="p-9441cde91574">如果原来对象的成员有指针，我们一般应当执行深拷贝；否则，当原对象消亡时，新对象的指针就会指向一个不存在的内存区域</li><li id="p-ccea80822e4b">拷贝构造函数具有一个参数，即为该类对象的引用</li><li id="p-6626364483bb">拷贝构造函数没有类型转换作用（只有一个参数的构造函数可以实现隐式类型转换）场景有：</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>A b = a 初始化赋值时；</span></span></code></pre></div><ul><li id="p-99ad88a7159c">函数按值传参时；</li><li id="p-b5c3f72657d4">函数返回一个类对象时；</li><li id="p-32cd6cee9443">when自定义拷贝构造函数？</li><li id="p-57f337dac51a">申请额外资源时，避免默认的构造函数带来的悬挂指针—&gt;深拷贝</li><li id="p-d50df0a8f7bb">友元函数能访问类中的保护成员吗？友元函数访问类中私有成员与成员函数访问私有成员的形式相同吗？</li><li id="p-fab8585bb90c">友元也可能是类/类成员函数，定义在类外部，但有权访问类的所有私有（private）成员和保护（protected）成员；尽管友元函数的原型有在类的定义中出现过，但是友元函数并不是类的成员函数（因此没有this）</li><li id="p-9156d73fba7f">能，相同</li><li id="p-e5ea99eb5ec8">常对象可以引用非常成员函数吗？非常对象可以引用常成员函数吗？</li><li id="p-66ebc2b10d6e">如果一个对象被声明为 const ，那么它的所有成员变量都不可以被修改。这一对象中的成员函数，有的是可以调用的，有的不行，其区别在于是否修改了成员变量。</li><li id="p-d7c186a196ed">不可以，可以</li><li id="p-d1a4ac10da2b">在类中定义了多个子对象，其构造函数调用子对象的构造函数的顺序取决于什么？</li><li id="p-f9e944761139">构造函数调用子对象的顺序取决于定义子对象的顺序；与构造函数的成员初始化列表中给出的子对象顺序无关</li><li id="p-f4ee67e5f4aa">简述Lambda表达式的作用，并比较它与重载了函数调用操作符的函数对象的差别</li><li id="p-7898ccd67ef4">lambda表达式一般用于定义一些简短的匿名函数。这样可以是整个程序更加简洁且紧凑，提高可读性</li><li id="p-7480e1a7d10b">差别：</li><li id="p-cc7bbe39beaf">Lambda 表达式是一种内联的、匿名的函数，直接在作用域内定义。语法简单：[捕获列表](参数列表) { 函数体 } ；通常更简洁且方便使用，适合短小的操作；可以通过捕获机制灵活地访问周围的变量</li><li id="p-b2c144fd5213">函数对象（Functor）是一个实现了 operator() 的类实例。定义相对较冗长，通常需要编写一个完整的类，包括构造函数和成员函数；适用于更复杂的操作或者需要持有状态（数据）的情况；可以有多个重载的</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>operator() 更灵活地处理不同的输入</span></span></code></pre></div><ul><li id="p-b51c149f4d9e">运算符重载使用成员函数方法和全局函数方法是否都可以？有区别的吗？</li><li id="p-bc9b1fe3dc88">运算符重载实际上通过函数来重新定义运算符的功能</li><li id="p-455f83a75fc2">两种方法都可以；参数个数不同</li><li id="p-c1d338522673">全局函数带有类参数；重载输出流符号必须是全局函数</li><li id="p-ac28098edf63">返回值类型：除了重载输出流符号返回ostream&amp; 外；其他按值返回，不需要额外优化（本就存在返回值优化）</li><li id="p-71e4cdedc388">涉及到动态内存的赋值操作符重载，都应该避免自我赋值</li><li id="p-0a66b3be7667">赋值运算符存在默认实现，默认实现为逐个成员赋值。我们也可以提供自定义的重载赋值运算符改写。</li><li id="p-12206dfe0f8d">赋值运算符类似拷贝构造函数，但返回类型为类对象的引用，通常返回*this 。这样，我们可进行链式赋值。</li><li id="p-02ecbe722ceb">什么是“五三原则”</li><li id="p-e6da2cce7bb0">三：如果一个类需要定义拷贝构造函数、拷贝赋值运算符或析构函数，则需要同时定义这三个</li><li id="p-ab1165ea12b0">五：如果一个类需要定义移动构造函数或移动赋值运算符，则需要同时定义这五个（移动、拷贝、析构以及其相应的赋值重载）</li><li id="p-734196d7a518">否则都使用默认函数</li><li id="p-bf8c50db2a24">什么是“野指针”？应该如何避免？</li><li id="p-908edf02fff3">内存泄露指一块内存没有任何指向它的指针，那么它的位置信息也就丢失了。此时，如果程序不关闭，这一块内存就再也无法分配给其他对象，也就无法被使用了。因此，解决办法是在最后一个指向他的指针消失前，把内存释放</li><li id="p-da03caab0773">野指针指指针指向的那块内存不可用，这很可能是因为指针没有正确初始化，或先前指向的内存区域已经被释放。</li><li id="p-640d0259392d">前者的解决办法是严格遵循 RAII 原则，后者的解决办法是在每次 delete 时把相应的指针全部设为 NULL 。</li><li id="p-0af69e629c62">智能指针也可以自动管理内存，避免内存泄露和野指针的问题</li><li id="p-6060584a5f45">unique_ptr 可以在对象生命期结束时（例如，超出作用域时）自动调用析构函数</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>shared_ptr 在当最后一个持有对象的 shared_ptr 被销毁或被赋值为另</span></span></code></pre></div><ul><li id="p-8c39c8ab65b5">一指针时，对象会被销毁</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>weak_ptr 持有被 shared_ptr 管理的对象的非拥有性「弱」引用：当某</span></span></code></pre></div><ul><li id="p-03fdde6b7354">个对象只有存在时才需要被访问，且随时可能被他人删除时，可以使用</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>weak_ptr 来跟踪该对象</span></span></code></pre></div><ul><li id="p-ac968493f023">什么是对象切片？</li><li id="p-dfe62ff3a990">将派生类对象赋值到基类对象时，会舍弃掉派生类相对基类特有的数据和方法——栈上的对象赋值给另一个对象</li><li id="p-cb8d33e53727">解决办法：使用引用或指针赋值</li></ul><p id="p-a980bd4884e3">OO的十大问题</p><p id="p-e065a8fbe7bc">1. 当类中未自主定义构造函数，compiler会提供默认构造函数，Why？What does Compiler</p><ul><li id="p-0cb3b05caf16">do for an“Empty”class？</li><li id="p-3a08d6e50a94">提供默认构造函数：</li><li id="p-409672fe8158">当一个类定义时，编译器需要能够创建该类的对象，默认构造函数的存在确保了类可以被实例化，即使用户没有定义任何构造函数；</li><li id="p-3ed53b77bc07">可以自动初始化类的成员变量：如果类的成员变量是基本数据类型（如 int , float ），在默认构造函数中，它们的值未经过用户定义，可能会导致未定义的行为。编译器生成的默认构造函数会将这些基本类型的成员初始化为未定义状态（不同编译器可能有所不同），确保它们具有每个对象实例所期望的状态。</li><li id="p-fea5a957accb">在 C++ 中，所有对象都有其生命周期，构造函数和析构函数负责这种生命周期的管理。自动生成的默认构造函数可以确保对象在被创建时获得有效的状态，以帮助防止潜在的错误和未定义行为。</li></ul><p id="p-01cb3cb39f1f">2. When构造函数、析构函数被定义为private？友元、static成员的使用，When？</p><ul><li id="p-c0c54fcd5daa">构造函数如果用private修饰——只能在类内创建对象——单例模式</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class A{</span></span>
<span class="line"><span>    A(); //只能在类内创建对象</span></span>
<span class="line"><span>    public:</span></span>
<span class="line"><span>    A* getA();</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>A::getA(){</span></span></code></pre></div><ul><li id="p-51d167699ba6">//getA可进行权限认证，限制某些对象才能使用</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>}</span></span></code></pre></div><ul><li id="p-b444ff331480">析构函数如果声明为private——用于强制自主控制对象存储分配在堆上，优化程序效率</li><li id="p-b9833597a89e">额外声明一个public的destroy函数</li><li id="p-75bb5f933d33">友元函数定义在类外部，但有权访问类的所有私有（private）成员和保护</li></ul><p id="p-33f353aa1b7c">（protected）成员</p><ul><li id="p-9c65944007d3">数据保护和数据存取效率之间的平衡</li><li id="p-69bc7520fa86">希望在某个类中访问另一个类的私有成员变量，并且不希望破坏被访问类的私有性</li><li id="p-3b76618bcc22">static成员提供了同一个类中不同对象间共享变量的方法；一个静态成员就是一个带有类名空间的全局变量</li><li id="p-de739d08903e">如果我们直接把它定义为全局变量，那么就丧失了 OOP 的数据保护，还会导致名空间污染</li></ul><p id="p-c2ccac3566b5">3. Why引入成员初始化表？ Why初始化表执行次序只与类数据成员的定义次序相关？</p><ul><li id="p-825cd0a33708">成员初始化表是构造函数的补充，减少编译器负担；执行先于构造函数体，是按照类成员的声明顺序进行初始化</li><li id="p-d5b0e35bfa3f">const常量成员只能在声明的同时定义，即只能在初始化表里初始化</li><li id="p-f65848893b21">static成员只能在类外定义；static const只能在声明的同时定义</li><li id="p-4adcde3c6a3f">任何不一致的初始化顺序都可能导致不可预测的结果。规定成员的初始化顺序为类成员的声明顺序消除了这种不确定性。</li></ul><p id="p-b9e997e94c5f">4. Why引入Copy constructor、 move constructor 、= 操作符重载？</p><ul><li id="p-8038d2a24330">Copy constructor：当一个对象管理动态分配的资源（例如，内存、文件句柄、网络连接等）时，需确保在拷贝对象时，分配新的资源，避免多个对象共享同一资源，导致资源冲突或内存泄漏</li><li id="p-aea20b8aafb7">move constructor：在处理大型对象（如容器、字符串等）时，复制整个对象可能会消耗大量时间和内存。移动构造函数通过转移资源，大大提高效率；避免了不必要的拷贝，直接将资源转移到目标对象</li><li id="p-2dc0e0ff4777">= 操作符重载：类似于拷贝构造函数，赋值运算符需要防止浅拷贝，确保正确管理动态资源，在实际赋值时，需要释放原有资源，并分配新资源支；还可以支持链式赋值（即a = b = c），这在许多情况下使代码更简洁和灵活</li></ul><p id="p-c590451bd280">5. What is Late Binding? How C++implement vitural ？</p><ul><li id="p-a70d3bc6aec3">动态绑定，即在运行时根据对象的实际类型来确定调用</li><li id="p-11a33e3fae31">实现动态绑定的函数就是虚函数。虚函数可以通过在函数声明前加 virtual 关键字来定义。</li><li id="p-8a98b7944d26">如果基类（或派生类）的某一函数被定义为虚函数，则它的派生类对其重定义的函数均为虚函数。这一属性可以一直传递下去。</li><li id="p-4a03a43b86a8">虚函数在完成构造后才会绑定。如果在基类构造（析构）函数内直接调用当前正在构造（析构）对象的虚函数，则还是会调用基类的虚函数（派生类仍未构造完成）</li><li id="p-5603c730603f">override 关键字可以明确告知编译器当前函数是覆盖基类中的一个虚函数</li><li id="p-87c72b7d815c">除了纯虚函数，虚函数可以有默认实现。如果派生类不重写，就会调用基类的默认实现。</li></ul><p id="p-12c717b7ef89">6. When we use virtual ？</p><ul><li id="p-163dbf5c03db">静态、内联、构造函数不能是虚函数。事实上，构造函数也没有必要是虚函数，因为它不涉及对象的指针和引用。</li><li id="p-40c5f223d883">析构函数可以（也应该）是虚函数。如果派生类申请了资源，则一定要定义虚析构函数。</li></ul><p id="p-0bb8aaec58c6">7. What public继承和non-public继承means？</p><ul><li id="p-0981c4b9a9bc">public继承才是真正意义上的&quot;is a&quot;关系</li><li id="p-5a6ab93f5811">非公有继承：</li><li id="p-194e4bdf55db">private 继承：基类 public 成员，protected 成员，private 成员的访问属性在派生类中分别变成：private, private, private</li><li id="p-ac7449096c10">protected 继承：基类 public 成员，protected 成员，private 成员的访问属性在派生类中分别变成：protected, protected, private</li></ul><p id="p-95894421f475">8. Why = () [] -&gt; 不能作为全局函数重载?</p><ul><li id="p-dfea3a03cde9">不可重载的操作符： . .* :: ?: sizeof （后面接名称的操作符；条件跳转的性质）</li><li id="p-ec1da56f2b3b">= () [] -&gt;第一个参数是对象，对象先于其他参数；涉及特定于对象的行为和对象内部状态访问，都应该在类内部实现</li><li id="p-fb475247dd9c">全局函数主要的用处是作为类成员函数的补充，增加符号的完备性</li></ul><p id="p-065b0d9ae497">9. When成员函数能返回&amp; ？</p><ul><li id="p-67288ff892b8">允许外部代码对类的私有成员进行直接修改</li><li id="p-fbbb5041daa2">返回其他对象的引用，这在实现链式调用（chain calls）时很常见</li></ul><p id="p-b62b52da8f53">10. When and How to 重载new、delete？</p><ul><li id="p-af06130fdbe9">有时针对某些系统的功能，我们希望手动管理动态内存的使用，而不使用 C++ 内置的 new 和 delete 的内存管理。这时，可以考虑重载 new 和 delete ，先一开始申请大块内存空间，然后自行管理。</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>new 重载的语法是 void *operator new (size_t *size, …) ，其中 size 是系</span></span></code></pre></div><ul><li id="p-5e81374d72ba">统自动计算申请对象的大小，后面的变长参数列表是传给 new 的其他形参。</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>delete 重载的语法是void operator delete(void *p, size_t size) ，其中</span></span></code></pre></div><ul><li id="p-0640c1fa2be6">p 是被撤销对象的地址，size 参数是可选的，代表撤销对象的大小。</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>同样，如果重载了 new/delete ，那么通过 new/delete 动态创建该类的对象时将</span></span></code></pre></div><ul><li id="p-59f18e4c80bb">不再调用内置的（预定义的）new/delete 。</li></ul><h2 id="h-b619ce87e12a" tabindex="-1">分析题</h2><p id="p-4188285a1a43">指出程序存在的问题</p><p id="p-cd93f5c096b4">1. 数组归还资源delete出错</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void main() {</span></span>
<span class="line"><span> poker* p = new poker[5];</span></span>
<span class="line"><span> int sum = 0;</span></span>
<span class="line"><span> for(int i=0; i&lt;5; i++, p++)</span></span>
<span class="line"><span> sum += p-&gt;id;</span></span>
<span class="line"><span> cout &lt;&lt; &quot;总点数为: &quot; &lt;&lt; sum &lt;&lt; endl;</span></span>
<span class="line"><span> delete p;</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-b191b396d4aa">由于p在for循环中被移动，原先p所申请的内存空间的首地址信息丢失，无法归还系统</li><li id="p-1347d1591adc">因此delete p时程序会出现异常中止</li></ul><p id="p-29beb86976d1">2. 函数返回的局部变量在函数外使用</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>int* get_input(){</span></span>
<span class="line"><span>    int numbers[10];</span></span>
<span class="line"><span>    for(int i=0;i&lt;10;i++){</span></span>
<span class="line"><span>        cin&gt;&gt;numbers[i];</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    return numbers;//编译器会提示：该局部变量的地址可以转义该函数</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>int find_max(int* inputs,int size){</span></span>
<span class="line"><span>    int i;</span></span>
<span class="line"><span>    int max=-1;</span></span>
<span class="line"><span>    for(int i=0;i&lt;size;i++){</span></span>
<span class="line"><span>        if(max&lt;inputes[i])max=inputs[i];</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    return max;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>int main(){</span></span>
<span class="line"><span>    int*inputs=get_input();</span></span>
<span class="line"><span>    int max=find_max(inputs,10);</span></span>
<span class="line"><span>    cout&lt;&lt;max;</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-3838ffb79407">局部变量存放在函数栈里，生命周期仅限于函数体内，会在函数返回后被销毁</li><li id="p-4662e386c25c">因此被返回的引用就成为了”无所指”的引用，程序会进入未知状态ub</li><li id="p-61b9b2fdcc25">——要么换成new+delete，要么换成vector</li></ul><p id="p-a0aabb0e6557">3. 常量指针与指针常量</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>const int x=0;</span></span>
<span class="line"><span>int y = 2;</span></span>
<span class="line"><span>const int *p1 = &amp;x;</span></span>
<span class="line"><span>int *const p2;//指针常量p2声明时就应该被初始化</span></span>
<span class="line"><span>int *p3;</span></span>
<span class="line"><span>p1 = &amp;y;</span></span>
<span class="line"><span>*p1 = 10;//指向常量的指针p1不能修改指向内容的值</span></span>
<span class="line"><span>p2 = &amp;y;//指针常量p2不能指向其他内容</span></span>
<span class="line"><span>p3 = &amp;x;//不能将普通的int型指针转化为const int型指针</span></span></code></pre></div><ul><li id="p-9da47652a67a">const int* 是指向常量int的指针，可以指向其他内容，但是不能修改指向内容的值</li><li id="p-9a06f02c6228">int* const 是指向int的指针常量，在声明的时候必须初始化，不能指向其他内容</li></ul><p id="p-8bb7518fd765-2">OO</p><p id="p-0fd6b367ad3e">1. 函数传参+对象的回收</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class A{</span></span>
<span class="line"><span>    int i, j;</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    A() { i=j=0; }</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>class B{</span></span>
<span class="line"><span>    A *p;</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    B() { p = new A; }</span></span>
<span class="line"><span>    ~B() { delete p; }</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>void f(B x){ ......}</span></span>
<span class="line"><span>void main(){</span></span>
<span class="line"><span>    B b;</span></span>
<span class="line"><span>    f(b); //</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-f538e8ebcdae">直接将对象作为函数参数，会导致函数结束时释放对象内存，但是B的正确释放时机应该是在 main结束，因此会重复调用B的析构函数，错误清除已清除的p</li><li id="p-b63694059e28">——将函数f中的参数改为（B &amp;b）</li></ul><p id="p-0a847f16910c">给出程序运行结果</p><p id="p-8bb7518fd765-3">OO</p><p id="p-cd8fd6f408c2">1. 继承+虚函数——不要重新定义继承来的缺省参数值!!!</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class Vehicle{</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>     virtual void run(int number = 10){</span></span>
<span class="line"><span>        cout &lt;&lt; &quot;we do not know how to run\\n&quot;;</span></span>
<span class="line"><span>     }</span></span>
<span class="line"><span>     virtual void stop(){ cout &lt;&lt; &quot;we do not know how to stop\\n&quot;;}</span></span>
<span class="line"><span>     void announce(){ cout &lt;&lt; &quot;this is a vehicle\\n&quot;;}</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>class Car:public Vehicle {</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>     void run(int number = 60){//子类改了也没用</span></span>
<span class="line"><span>        cout &lt;&lt; &quot;driving at &quot; &lt;&lt; number &lt;&lt; &quot; km/h\\n&quot;;</span></span>
<span class="line"><span>     }</span></span>
<span class="line"><span>     void stop(){ cout &lt;&lt;&quot;brake to stop \\n&quot;; }</span></span>
<span class="line"><span>     void announce(){ cout &lt;&lt; &quot;this is a car\\n&quot;; }</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>void main(){</span></span>
<span class="line"><span>    Vehicle v1,*v2;</span></span>
<span class="line"><span>    Car c1;</span></span>
<span class="line"><span>    v1.run(); //&quot;we do not know how to run\\n&quot;</span></span>
<span class="line"><span>    c1.announce(); //&quot;this is a car\\n&quot;</span></span>
<span class="line"><span>    v2 = &amp;c1;</span></span>
<span class="line"><span>    v2-&gt;run(); //&quot;driving at 10km/h\\n&quot;</span></span>
<span class="line"><span>    v2-&gt;stop(); //&quot;brake to stop \\n&quot;</span></span>
<span class="line"><span>    v2-&gt;announce(); //&quot;this is a vehicle\\n&quot;</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-65f463e05020">run 函数被声明为虚函数（virtual ），这意味着当通过基类指针 ( v2 ) 调用 run 时，哪个版本的 run 被调用是由指针实际指向的对象类型决定的</li><li id="p-1ff093c4d310">默认参数是静态绑定的，这意味着在编译期间决定使用哪个默认参数</li><li id="p-e47dcff22537">announce 函数在 Vehicle 中不是虚函数，因此在 Car 中重写它并不会影响基类指针的行为</li></ul><p id="p-3db4cf2a2016">2. 继承+错误处理</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class Error {</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    virtual void show(){ cout &lt;&lt; &quot;something is error&quot;&lt;&lt;endl;}</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>class nameError:public Error {</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    void show() { cout&lt;&lt;&quot;name is error&quot;&lt;&lt;endl; }</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>class ageError:public Error {</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    void show() { cout&lt;&lt;&quot;age is error&quot;&lt;&lt;endl; }</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>class Person {</span></span>
<span class="line"><span>private:</span></span>
<span class="line"><span>    int age;</span></span>
<span class="line"><span>    char* name;</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    void setAge(int a) {</span></span>
<span class="line"><span>        ageError ag;</span></span>
<span class="line"><span>        if(a&lt;0||a&gt;100)</span></span>
<span class="line"><span>            throw ag;</span></span>
<span class="line"><span>        this-&gt;age=a;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    void setName(char* str){</span></span>
<span class="line"><span>        nameError ne;</span></span>
<span class="line"><span>        if(str==&quot;exit&quot;)</span></span>
<span class="line"><span>            throw ne;</span></span>
<span class="line"><span>        this-&gt;name=str;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>void catcher(int command, Person p){</span></span>
<span class="line"><span>    try {</span></span>
<span class="line"><span>        switch(command){</span></span>
<span class="line"><span>            case 1:</span></span>
<span class="line"><span>                p.setAge(101);</span></span>
<span class="line"><span>                break;</span></span>
<span class="line"><span>            case 2:</span></span>
<span class="line"><span>                p.setName(&quot;exit&quot;);</span></span>
<span class="line"><span>                break;</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    } catch(nameError ner){</span></span>
<span class="line"><span>        ner.show();</span></span>
<span class="line"><span>    } catch(Error er) {</span></span>
<span class="line"><span>        er.show();</span></span>
<span class="line"><span>    } catch(ageError aer){</span></span>
<span class="line"><span>        aer.show();</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>int main(void) {</span></span>
<span class="line"><span>    Person p;</span></span>
<span class="line"><span>    catcher(1, p); //something is error</span></span>
<span class="line"><span>    catcher(2, p); //name is error</span></span>
<span class="line"><span>    return 0;</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-a53b84cec018">在catch的时候父类Error在ageError前，shadow了子类</li></ul><p id="p-87bf433df0e6">3. 类的创建与回收</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class A{</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    A() { cout &lt;&lt; &quot;in A &#39;s constructor\\n &quot;; };</span></span>
<span class="line"><span>    ~A() { cout &lt;&lt; &quot;in A &#39;s destructor\\n &quot;; };</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>class B{</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    B() { cout &lt;&lt; &quot;in B &#39;s constructor\\n &quot;; };</span></span>
<span class="line"><span>    ~B() { cout &lt;&lt; &quot;in B &#39;s destructor\\n &quot;; };</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>class C: public B{</span></span>
<span class="line"><span>private:</span></span>
<span class="line"><span>    A a;</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    C(){ cout &lt; &lt; &quot;in C &#39;s constructor\\n &quot;; };</span></span>
<span class="line"><span>    ~C(){ cout &lt; &lt; &quot;in C &#39;s destructor\\n &quot;; };</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>void main(){</span></span>
<span class="line"><span>    A a;//&quot;in A &#39;s constructor\\n &quot;</span></span>
<span class="line"><span>    B *p=new C;//&quot;in B &#39;s constructor\\n &quot;&quot;in A &#39;s constructor\\n &quot;&quot;in C &#39;s</span></span>
<span class="line"><span>constructor\\n &quot;</span></span>
<span class="line"><span>    delete p;//&quot;in B &#39;s destructor\\n &quot;&quot;in A &#39;s destructor\\n &quot;</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-c711147aeb8e">派生类进行构造时，默认先执行基类的无参构造函数，然后执行派生类成员类的构造函数（如果有的话），最后执行派生类的相应构造函数。如果要执行基类的有参构造函数，则必须在派生类构造函数的成员初始化表中使用。</li><li id="p-073b6d831698">通过基类指针删除派生类对象，先调用基类的析构函数，子类的析构函数调用后再调用成员对象的析构函数</li><li id="p-aac2c5c7896d">注意函数栈上如果有多个对象，析构的顺序应该和创建的顺序相反（先进后出）！！</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>delete p ：</span></span></code></pre></div><ul><li id="p-c9ebe5d5a485">如果指针是指向基类的对象，调用基类的析构函数</li><li id="p-d8dc10eda062">如果指针是指向派生类的对象，并且基类的析构函数是虚函数，那么基类析构函数完成后，派生类的析构函数将被调用</li><li id="p-76d9672f7f4f">如果基类的析构函数不是虚拟的，则不会调用派生类的析构函数</li></ul><p id="p-6aba2ccc81b6">4. 虚继承是动态绑定</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class A{</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    A() {f(); }</span></span>
<span class="line"><span>    virtual void f(){ cout &lt;&lt; &quot;A::f()&quot; &lt;&lt; endl; g(); }</span></span>
<span class="line"><span>    void g(){ cout &lt;&lt; &quot;A::g()&quot; &lt;&lt; endl; }</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>class B: public A{</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    void f(){</span></span>
<span class="line"><span>        cout &lt;&lt; &quot;B::f()&quot; &lt;&lt; endl;</span></span>
<span class="line"><span>        g();</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    void g(){ cout &lt;&lt; &quot;B::g()&quot; &lt;&lt; endl; }</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>int main(){</span></span>
<span class="line"><span>    A* ptr = new B(); // A::A(), A::f(), B::B()</span></span>
<span class="line"><span>    ptr-&gt;f(); // B::f(), B::g()</span></span>
<span class="line"><span>    //NOT: B::f(), A::g()</span></span>
<span class="line"><span>    ptr-&gt;g(); // 4. A::g()</span></span>
<span class="line"><span>    delete ptr;</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-4c8478387565">注意：</li><li id="p-8eba32d5f530">B::f() 中调用了 g() ，即 this-&gt;g() 。由于 g 不是虚函数，且 this 指针的类型为 B* ，所以根据静态绑定的原则，只看指针的定义类型，直接调用 B::g() ；</li><li id="p-9a9d8b45995b">而ptr-&gt;g(); 由于 g 不是虚函数，且 ptr 指针的类型为 A* ，所以根据静态绑定的原则，直</li></ul><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>接调用 A::g()</span></span></code></pre></div><p id="p-a0edfe083d98">5. 静态成员变量</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>class B {</span></span>
<span class="line"><span>public:</span></span>
<span class="line"><span>    B() { cout&lt;&lt;++b&lt;&lt;endl; }</span></span>
<span class="line"><span>    ~B() { cout&lt;&lt;b--&lt;&lt;endl; }</span></span>
<span class="line"><span>    static int Getb() { return b; }</span></span>
<span class="line"><span>private:</span></span>
<span class="line"><span>    static int b;</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span>int B::b=10; //</span></span>
<span class="line"><span>void main() {</span></span>
<span class="line"><span>    B b1,b2,b3; //11,12,13</span></span>
<span class="line"><span>    cout&lt;&lt;B::Getb()&lt;&lt;endl; //13</span></span>
<span class="line"><span>}//13,12,11</span></span></code></pre></div><p id="p-10e045a7b887-2">结构化</p><p id="p-2b609f5531ae">1. 数组+指针</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void main(){</span></span>
<span class="line"><span>int a[5]={1,2,3,4,5};</span></span>
<span class="line"><span>int *ptr=(int *)(&amp;a+1);</span></span>
<span class="line"><span>cout &lt;&lt; *(a+1) &lt;&lt; &quot;, &quot; &lt;&lt; *(ptr-1) &lt;&lt; endl; //2,5</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-b6da81bb905e">&amp;a+1不是首地址+1，系统会认为是加一个a数组的偏移，是偏移了一个数组的大小(本例是5个 int)</li></ul><p id="p-0021fe5b7c69">（如果改成int *ptr=(int *)(a+1) 才表示首地址+1）</p><p id="p-8bac948fff04">2. 函数不要返回临时变量的地址！！！</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>char* GetString1(){</span></span>
<span class="line"><span>    char p[] = &quot;Hello World&quot;;</span></span>
<span class="line"><span>    return p; //函数结束这个数组的内存会被释放掉</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>char* GetString2(){</span></span>
<span class="line"><span>    char *p = &quot;Hello World&quot;;</span></span>
<span class="line"><span>    return p; //p是一个指针，它指向的是字符串常量区的一个常量字符串</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>void main(){</span></span>
<span class="line"><span>    cout&lt;&lt;&quot;GetString1 returns:&quot;&lt;&lt; GetString1()&lt;&lt;endl; //输出不确定</span></span>
<span class="line"><span>    cout&lt;&lt;&quot;GetString2 returns:&quot;&lt;&lt; GetString2()&lt;&lt;endl; //&quot;Hello World&quot;</span></span>
<span class="line"><span>}</span></span></code></pre></div><p id="p-70cfd4cd12f8">3. 数组，字符串的比较</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>void main(){</span></span>
<span class="line"><span>char str1[] = &quot;abc&quot;;</span></span>
<span class="line"><span>char str2[] = &quot;abc&quot;;</span></span>
<span class="line"><span>const char str3[] = &quot;abc&quot;;</span></span>
<span class="line"><span>const char str4[] = &quot;abc&quot;;</span></span>
<span class="line"><span>const char *str5 = &quot;abc&quot;;</span></span>
<span class="line"><span>const char *str6 = &quot;abc&quot;;</span></span>
<span class="line"><span>char *str7 = &quot;abc&quot;;</span></span>
<span class="line"><span>char *str8 = &quot;abc&quot;;</span></span>
<span class="line"><span>cout &lt;&lt; ( str1 == str2 ) &lt;&lt; endl; //0</span></span>
<span class="line"><span>cout &lt;&lt; ( str3 == str4 ) &lt;&lt; endl; //0</span></span>
<span class="line"><span>cout &lt;&lt; ( str5 == str6 ) &lt;&lt; endl; //1</span></span>
<span class="line"><span>cout &lt;&lt; ( str7 == str8 ) &lt;&lt; endl; //1</span></span>
<span class="line"><span>}</span></span></code></pre></div><ul><li id="p-f3a41682b07c">str1,str2,str3,str4是数组变量，它们有各自的内存空间；而str5,str6,str7,str8是指针，它们指向相同的常</li><li id="p-c193eda0083c">量区域。const的目的是混淆视听。</li></ul><h2 id="h-48238566c0f7" tabindex="-1">程序填充</h2><h2 id="h-98dde3d42ec4" tabindex="-1">编程题</h2><p id="p-8bb7518fd765-4">OO</p>`,128)])])}const h=a(l,[["render",e]]);export{r as __pageData,h as default};
